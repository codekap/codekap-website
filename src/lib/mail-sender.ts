/**
 * Lightweight Resend email client using native fetch.
 * Runs strictly server-side to prevent credential leakage.
 */

interface SendEmailParams {
  to: string;
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
}

export async function sendEmail({ to, subject, html, text, replyTo }: SendEmailParams) {
  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.FROM_EMAIL || "info@codekap.in";
  const fromName = process.env.FROM_NAME || "CodeKap";

  if (!apiKey) {
    console.error("RESEND_API_KEY environment variable is missing. Email sending skipped.");
    return { success: false, error: "RESEND_API_KEY is not configured" };
  }

  const payload: any = {
    from: `${fromName} <${fromEmail}>`,
    to: [to],
    subject: subject,
    html: html,
  };

  if (text) {
    payload.text = text;
  }
  if (replyTo) {
    payload.reply_to = replyTo;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Resend API returned an error:", data);
      return { success: false, error: data.message || "Failed to send email" };
    }

    return { success: true, id: data.id };
  } catch (err: any) {
    console.error("Error calling Resend API:", err);
    return { success: false, error: err.message || "Fetch exception" };
  }
}

/**
 * Standard branded email templates wrapper
 */
export function getInternalLeadTemplate(type: string, data: Record<string, string>) {
  const fieldsHtml = Object.entries(data)
    .filter(([_, val]) => val && val !== "N/A")
    .map(
      ([key, val]) => `
      <tr style="border-bottom: 1px solid #f0f0f0;">
        <td style="padding: 10px; font-weight: bold; color: #1a1a2e; text-transform: capitalize; width: 140px;">${key.replace(/([A-Z])/g, ' $1')}</td>
        <td style="padding: 10px; color: #333333;">${val}</td>
      </tr>`
    )
    .join("");

  return `
    <div style="font-family: 'Hanken Grotesk', 'Inter', Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 16px; overflow: hidden; background-color: #ffffff;">
      <!-- Header -->
      <div style="background-color: #1a1a2e; padding: 24px; text-align: center; border-bottom: 3px solid #d4af37;">
        <h2 style="color: #ffffff; margin: 0; font-size: 20px; letter-spacing: 1px;">CODEKAP INTERNAL ALERTS</h2>
        <p style="color: #d4af37; margin: 5px 0 0 0; font-size: 12px; font-weight: bold; text-transform: uppercase;">New ${type}</p>
      </div>
      <!-- Body -->
      <div style="padding: 24px;">
        <p style="color: #333333; font-size: 14px; line-height: 1.6;">Hello Team,</p>
        <p style="color: #333333; font-size: 14px; line-height: 1.6;">A new inquiry has been submitted through the CodeKap platform. Details below:</p>
        
        <table style="width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 13px;">
          <tbody>
            ${fieldsHtml}
            <tr style="border-bottom: 1px solid #f0f0f0;">
              <td style="padding: 10px; font-weight: bold; color: #1a1a2e; width: 140px;">Timestamp</td>
              <td style="padding: 10px; color: #333333;">${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST</td>
            </tr>
          </tbody>
        </table>
      </div>
      <!-- Footer -->
      <div style="background-color: #f9fafb; padding: 16px; text-align: center; border-top: 1px solid #e5e7eb; font-size: 11px; color: #6b7280;">
        <p style="margin: 0;">CodeKap Technologies © ${new Date().getFullYear()} | Secure Backend System</p>
      </div>
    </div>
  `;
}

export function getClientReceiptTemplate(name: string, requirementType: string) {
  return `
    <div style="font-family: 'Hanken Grotesk', 'Inter', Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 16px; overflow: hidden; background-color: #ffffff;">
      <!-- Header -->
      <div style="background-color: #1a1a2e; padding: 30px 24px; text-align: center; border-bottom: 3px solid #d4af37;">
        <span style="color: #d4af37; font-size: 10px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase;">Your Vision. Our Code.</span>
        <h2 style="color: #ffffff; margin: 8px 0 0 0; font-size: 22px; font-weight: 800;">We've received your enquiry — CodeKap</h2>
      </div>
      <!-- Body -->
      <div style="padding: 30px 24px; font-size: 14px; line-height: 1.6; color: #333333;">
        <p style="margin-top: 0;">Hi ${name},</p>
        <p>Thank you for reaching out to <strong>CodeKap Technologies</strong>.</p>
        <p>We've successfully received your inquiry regarding <strong>${requirementType}</strong>. Our lead solutions architect and product managers are already reviewing your scope description.</p>
        <p>One of our team members will get in touch with you shortly (normally within 2 hours during active working cycles) to coordinate further steps.</p>
        
        <div style="margin: 30px 0; text-align: center;">
          <a href="https://codekap.in" style="background-color: #d4af37; color: #1a1a2e; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 13px; display: inline-block;">Visit Our Website</a>
        </div>
        
        <p style="margin-bottom: 0;">Regards,<br/><strong>Team CodeKap</strong><br/><span style="color: #6b7280; font-size: 12px;">Zirakpur, Punjab, India</span></p>
      </div>
      <!-- Footer -->
      <div style="background-color: #1a1a2e; color: #a0aec0; padding: 20px; text-align: center; font-size: 11px;">
        <p style="margin: 0 0 8px 0;">Need immediate help? Chat with us on <a href="https://wa.me/919914757134" style="color: #d4af37; text-decoration: none; font-weight: bold;">WhatsApp</a></p>
        <p style="margin: 0;">CodeKap Technologies • Software • AI • SaaS • Digital Transformation</p>
      </div>
    </div>
  `;
}

export function getClientBookingTemplate(name: string, date: string, time: string) {
  return `
    <div style="font-family: 'Hanken Grotesk', 'Inter', Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 16px; overflow: hidden; background-color: #ffffff;">
      <!-- Header -->
      <div style="background-color: #1a1a2e; padding: 30px 24px; text-align: center; border-bottom: 3px solid #d4af37;">
        <span style="color: #d4af37; font-size: 10px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase;">Confirmed Booking</span>
        <h2 style="color: #ffffff; margin: 8px 0 0 0; font-size: 22px; font-weight: 800;">Your CodeKap Consultation is Confirmed</h2>
      </div>
      <!-- Body -->
      <div style="padding: 30px 24px; font-size: 14px; line-height: 1.6; color: #333333;">
        <p style="margin-top: 0;">Hi ${name},</p>
        <p>Your technical strategy consultation request has been successfully received and confirmed by <strong>CodeKap Technologies</strong>.</p>
        
        <!-- Slot Panel -->
        <div style="background-color: #f9fafb; border-left: 4px solid #d4af37; padding: 16px; margin: 20px 0; border-radius: 0 8px 8px 0;">
          <h4 style="margin: 0 0 8px 0; color: #1a1a2e; font-size: 14px;">Meeting Coordinates:</h4>
          <p style="margin: 0 0 4px 0; font-size: 13px;"><strong>Date:</strong> ${date}</p>
          <p style="margin: 0 0 4px 0; font-size: 13px;"><strong>Time:</strong> ${time}</p>
          <p style="margin: 0; font-size: 13px;"><strong>Timezone:</strong> Asia/Kolkata (IST)</p>
        </div>

        <p>Our solutions architect will contact you shortly via email/phone to share the meeting link (Google Meet) or coordinate details.</p>
        <p>If you need to make changes or reschedule, please reply to this email or reach us on WhatsApp.</p>
        
        <p style="margin-bottom: 0;">Regards,<br/><strong>Team CodeKap</strong><br/><span style="color: #6b7280; font-size: 12px;">Zirakpur, Punjab, India</span></p>
      </div>
      <!-- Footer -->
      <div style="background-color: #1a1a2e; color: #a0aec0; padding: 20px; text-align: center; font-size: 11px;">
        <p style="margin: 0 0 8px 0;">Urgent rescheduling? Reach us on <a href="https://wa.me/919914757134" style="color: #d4af37; text-decoration: none; font-weight: bold;">WhatsApp</a></p>
        <p style="margin: 0;">CodeKap Technologies • Software • AI • SaaS • Digital Transformation</p>
      </div>
    </div>
  `;
}

export function getClientCareerTemplate(name: string, role: string) {
  return `
    <div style="font-family: 'Hanken Grotesk', 'Inter', Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 16px; overflow: hidden; background-color: #ffffff;">
      <!-- Header -->
      <div style="background-color: #1a1a2e; padding: 30px 24px; text-align: center; border-bottom: 3px solid #d4af37;">
        <span style="color: #d4af37; font-size: 10px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase;">Careers at CodeKap</span>
        <h2 style="color: #ffffff; margin: 8px 0 0 0; font-size: 22px; font-weight: 800;">Application Received — CodeKap</h2>
      </div>
      <!-- Body -->
      <div style="padding: 30px 24px; font-size: 14px; line-height: 1.6; color: #333333;">
        <p style="margin-top: 0;">Hi ${name},</p>
        <p>Thank you for your interest in working with <strong>CodeKap Technologies</strong>.</p>
        <p>We've successfully received your career application for the role of <strong>${role}</strong>, along with your resume and profile credentials.</p>
        <p>Our talent acquisition team will review your application details, experience, and uploaded portfolio elements. If your background matches our open engineering requirements, we will contact you directly to schedule a technical alignment review.</p>
        <p>Thank you again for taking the time to share your application with CodeKap.</p>
        
        <p style="margin-bottom: 0;">Regards,<br/><strong>HR Operations</strong><br/><strong>CodeKap Technologies</strong></p>
      </div>
      <!-- Footer -->
      <div style="background-color: #1a1a2e; color: #a0aec0; padding: 20px; text-align: center; font-size: 11px;">
        <p style="margin: 0;">CodeKap Technologies • Software • AI • SaaS • Digital Transformation</p>
      </div>
    </div>
  `;
}
