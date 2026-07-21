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

    const { application_id, recruiter_id, title, type, scheduled_at, duration_minutes } = await req.json()

    if (!application_id || !recruiter_id || !scheduled_at) {
      return new Response(JSON.stringify({ error: "Missing required parameters" }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    // 1. Fetch Candidate details from application
    const { data: appData, error: appError } = await supabaseClient
      .from('applications')
      .select('id, candidate_id, jobs(title), internships(title)')
      .eq('id', application_id)
      .single()

    if (appError || !appData) {
      return new Response(JSON.stringify({ error: "Application context not found" }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    // Generate a secure mock video meeting link
    const meetingRoomId = Math.random().toString(36).substring(2, 12);
    const meetingLink = `https://meet.workspot.ai/${meetingRoomId}`;

    // 2. Insert interview scheduling entry
    const { data: interview, error: interviewError } = await supabaseClient
      .from('interviews')
      .insert({
        application_id,
        recruiter_id,
        title,
        type: type || 'technical',
        scheduled_at,
        duration_minutes: duration_minutes || 45,
        meeting_link: meetingLink,
        status: 'scheduled'
      })
      .select()
      .single()

    if (interviewError) throw interviewError;

    // 3. Update application stage status to 'interview'
    await supabaseClient
      .from('applications')
      .update({ status: 'interview' })
      .eq('id', application_id);

    // 4. Create candidate notification alert
    const jobTitle = appData.jobs?.title || appData.internships?.title || "WorkSpot role";
    await supabaseClient.from('notifications').insert({
      profile_id: appData.candidate_id,
      title: "Interview Scheduled!",
      content: `Your interview for "${jobTitle}" has been scheduled for ${new Date(scheduled_at).toLocaleString()}. Join via link: ${meetingLink}`,
      type: 'interview_schedule',
      action_url: `/interview-center`
    });

    return new Response(JSON.stringify({ success: true, interview }), {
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
