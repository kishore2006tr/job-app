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

    const { recruiter_id, company_domain } = await req.json()

    if (!recruiter_id || !company_domain) {
      return new Response(JSON.stringify({ error: "Missing parameters" }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    // 1. Fetch Recruiter profile and email
    const { data: profile, error: profileError } = await supabaseClient
      .from('profiles')
      .select('email')
      .eq('id', recruiter_id)
      .single()

    if (profileError || !profile) {
      return new Response(JSON.stringify({ error: "Recruiter profile not found" }), {
        status: 404,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    // 2. Validate email domain match
    const emailDomain = profile.email.split('@')[1];
    const isDomainMatch = emailDomain.toLowerCase() === company_domain.toLowerCase();

    // Check if domain is a public provider (gmail, outlook etc.)
    const publicProviders = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'icloud.com'];
    const isCorporate = !publicProviders.includes(emailDomain.toLowerCase());

    if (isDomainMatch && isCorporate) {
      // 3. Mark recruiter as verified in the database
      const { error: updateError } = await supabaseClient
        .from('recruiters')
        .update({ verified_by_admin: true })
        .eq('id', recruiter_id)

      if (updateError) throw updateError;

      // Log verification audit
      await supabaseClient.from('audit_logs').insert({
        operator_id: recruiter_id,
        action: 'VERIFY_RECRUITER_SUCCESS',
        table_name: 'recruiters',
        record_id: recruiter_id,
        details: { domain: company_domain }
      });

      return new Response(JSON.stringify({ verified: true, message: "Recruiter corporate email verified successfully." }), {
        status: 200,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    return new Response(JSON.stringify({ verified: false, error: "Email domain does not match corporate registration details." }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    })

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    })
  }
})
