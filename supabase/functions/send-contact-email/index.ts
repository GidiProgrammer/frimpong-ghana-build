import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@4.0.0";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface ContactEmailRequest {
  name: string;
  email: string;
  phone?: string;
  message: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, email, phone, message }: ContactEmailRequest = await req.json();

    // Fetch company info and email settings from database
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const { data: companyData } = await supabase
      .from("company_info")
      .select("key, value");

    // Create a map of company info
    const info: Record<string, string> = {};
    companyData?.forEach((item: { key: string; value: string | null }) => {
      info[item.key] = item.value || "";
    });

    // Get values with defaults
    const adminEmail = info.email || "ikfrimpong123@yahoo.com";
    const companyName = info.company_name || "IKF Construction";
    const address = info.address || "P.O. Box 7108, Accra – North, Ghana";
    const phonePrimary = info.phone_primary || "0244539635";
    const phoneSecondary = info.phone_secondary || "0208890901";
    
    // Email template customization
    const emailSubject = info.email_subject || `Thank you for contacting ${companyName}`;
    const emailGreeting = (info.email_greeting || "Thank you for your message, {name}!").replace("{name}", name);
    const emailBody = info.email_body || "We have received your message and will get back to you as soon as possible.";
    const emailClosing = info.email_closing || "Best regards,";
    const emailSignature = info.email_signature || `${companyName} Team`;
    const emailLogo = info.email_logo || "";
    const headerColor = info.email_header_color || "#2c3e50";
    const buttonColor = info.email_button_color || "#3498db";

    // Send email to the company
    const emailResponse = await resend.emails.send({
      from: `${companyName} <onboarding@resend.dev>`,
      to: [adminEmail],
      replyTo: email,
      subject: `New Contact Form Submission from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2c3e50;">New Contact Form Submission</h2>
          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ''}
            <p><strong>Message:</strong></p>
            <p style="white-space: pre-wrap;">${message}</p>
          </div>
          <p style="color: #7f8c8d; font-size: 12px;">This message was sent from your website contact form.</p>
        </div>
      `,
    });

    console.log("Email sent successfully:", emailResponse);

    // Send confirmation email to the customer
    const logoHtml = emailLogo 
      ? `<div style="text-align: center; margin-bottom: 20px;"><img src="${emailLogo}" alt="${companyName}" style="max-height: 60px; width: auto;" /></div>` 
      : "";

    await resend.emails.send({
      from: `${companyName} <onboarding@resend.dev>`,
      to: [email],
      subject: emailSubject,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          ${logoHtml}
          <h2 style="color: ${headerColor};">${emailGreeting}</h2>
          <p>${emailBody}</p>
          <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid ${buttonColor};">
            <p style="font-weight: bold; color: ${headerColor};">Your message:</p>
            <p style="white-space: pre-wrap;">${message}</p>
          </div>
          <p>${emailClosing}<br><strong style="color: ${headerColor};">${emailSignature}</strong></p>
          <hr style="border: none; border-top: 1px solid #e0e0e0; margin: 30px 0;">
          <p style="color: #7f8c8d; font-size: 12px;">
            ${address}<br>
            Phone: ${phonePrimary} / ${phoneSecondary}<br>
            Email: ${adminEmail}
          </p>
        </div>
      `,
    });

    return new Response(
      JSON.stringify({ 
        success: true,
        message: "Email sent successfully" 
      }), 
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: any) {
    console.error("Error in send-contact-email function:", error);
    return new Response(
      JSON.stringify({ 
        success: false,
        error: error.message || "Failed to send email"
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
