import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.38.4"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    const { resume_version_id, job_id } = await req.json()

    if (!resume_version_id) {
      return new Response(JSON.stringify({ error: "Missing resume_version_id parameter" }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    // 1. Fetch resume version file details
    const { data: rv, error: rvError } = await supabaseClient
      .from('resume_versions')
      .select('file_path, file_name, resume_id')
      .eq('id', resume_version_id)
      .single()

    if (rvError || !rv) {
      return new Response(JSON.stringify({ error: "Resume version record not found" }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    // 2. Download resume PDF/Doc file from Supabase Storage
    const { data: fileData, error: downloadError } = await supabaseClient
      .storage
      .from('resumes')
      .download(rv.file_path)

    if (downloadError || !fileData) {
      return new Response(JSON.stringify({ error: "Failed to download file from storage bucket" }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    // 3. Forward to Python FastAPI AI service
    const aiServiceUrl = Deno.env.get('AI_SERVICE_URL') ?? 'http://localhost:8000';
    
    // Create multipart form payload for FastAPI
    const formData = new FormData()
    const blob = new Blob([fileData], { type: 'application/pdf' })
    formData.append('file', blob, rv.file_name)

    // Call FastAPI resume parser
    const parseRes = await fetch(`${aiServiceUrl}/resume/parse`, {
      method: 'POST',
      body: formData
    })

    if (!parseRes.ok) {
      const errTxt = await parseRes.text();
      throw new Error(`AI service parse endpoint failed: ${errTxt}`);
    }

    const parseResult = await parseRes.json()

    // 4. Save parsed items and text embeddings back into resume_versions
    const { error: updateError } = await supabaseClient
      .from('resume_versions')
      .update({
        parsed_data: parseResult.parsed_data,
        ats_score: parseResult.ats_score,
        embedding: parseResult.embedding -- 384-dimensional vector float array
      })
      .eq('id', resume_version_id)

    if (updateError) throw updateError;

    // 5. If application or job context is provided, recalculate matching logic
    if (job_id) {
      const { data: job, error: jobError } = await supabaseClient
        .from('jobs')
        .select('description, requirements')
        .eq('id', job_id)
        .single()

      if (!jobError && job) {
        // Call FastAPI job matcher
        const matchRes = await fetch(`${aiServiceUrl}/resume/score`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            resume_text: parseResult.raw_text,
            job_description: `${job.title}\n${job.description}\n${job.requirements}`
          })
        })

        if (matchRes.ok) {
          const matchResult = await matchRes.json()
          
          // Update matching stats in application tables
          await supabaseClient
            .from('applications')
            .update({
              ats_score: matchResult.ats_score,
              ai_match_explanation: matchResult.explanation
            })
            .eq('resume_version_id', resume_version_id)
            .eq('job_id', job_id)
        }
      }
    }

    return new Response(JSON.stringify({ success: true, message: "Resume parsed and embedding synced successfully." }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    })

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    })
  }
})
