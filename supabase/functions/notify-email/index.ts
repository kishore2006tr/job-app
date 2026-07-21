import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { to_email, to_name, subject, template_type, context } = await req.json()

    if (!to_email || !subject || !template_type) {
      return new Response(JSON.stringify({ error: "Missing parameters" }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      })
    }

    // Build template content body
    let emailHtml = "";
    if (template_type === 'interview') {
      emailHtml = `
        <h1>Hi ${to_name || 'Candidate'},</h1>
        <p>Your upcoming interview has been successfully scheduled.</p>
        <p><strong>Details:</strong></p>
        <ul>
          <li>Role: ${context.role_title}</li>
          <li>Date: ${context.scheduled_time}</li>
          <li>Meeting Link: <a href="${context.meeting_url}">${context.meeting_url}</a></li>
        </ul>
        <br />
        <p>Best regards,<br/>The WorkSpot Team</p>
      `;
    } else if (template_type === 'application_stage') {
      emailHtml = `
        <h1>Hi ${to_name || 'Candidate'},</h1>
        <p>The status of your application for <strong>${context.role_title}</strong> at <strong>${context.company_name}</strong> has been updated to:</p>
        <h2>${context.status.toUpperCase()}</h2>
        <p>Please log in to your WorkSpot portal to check the latest feedback and next steps.</p>
        <br />
        <p>Best regards,<br/>The WorkSpot Team</p>
      `;
    } else {
      emailHtml = `
        <h1>Hello ${to_name || 'User'},</h1>
        <p>${context.message || 'You have a new update in your WorkSpot Dashboard.'}</p>
        <br />
        <p>Best regards,<br/>The WorkSpot Team</p>
      `;
    }

    // Call mock mailer API or Deno print logs (simulating mail delivery)
    console.log(`[MAILER SUCCESS] Sent email to ${to_email} with subject: "${subject}"`);
    console.log(`Content HTML: \n${emailHtml}`);

    return new Response(JSON.stringify({ success: true, message: `Transactional notification sent successfully to ${to_email}.` }), {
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
