import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export interface LeadNotification {
  name: string;
  mobile: string;
  city: string;
  plotSize: string;
  budget: string;
  projectType: string;
  startMonth: string;
  notes?: string;
  submittedAt: string;
}

export async function sendLeadNotification(lead: LeadNotification): Promise<boolean> {
  try {
    const { data, error } = await resend.emails.send({
      from: 'Nesthome Leads <onboarding@resend.dev>',
      to: ['prakhart819@gmail.com'],
      subject: `🏠 New Lead: ${lead.name} from ${lead.city}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: #2d5a4a; color: white; padding: 20px; border-radius: 10px 10px 0 0;">
            <h1 style="margin: 0; font-size: 24px;">🏠 New Lead Received!</h1>
          </div>
          
          <div style="background: #f9f9f9; padding: 20px; border: 1px solid #ddd;">
            <h2 style="color: #2d5a4a; margin-top: 0;">Customer Details</h2>
            
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold; width: 40%;">Name</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${lead.name}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Mobile</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">
                  <a href="tel:${lead.mobile}" style="color: #2d5a4a;">${lead.mobile}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">City</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${lead.city}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Plot Size</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${lead.plotSize} sq.ft</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Budget</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; color: #d4af37; font-weight: bold;">${lead.budget}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Project Type</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${lead.projectType}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Start Timeline</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${lead.startMonth}</td>
              </tr>
              ${lead.notes ? `
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Notes</td>
                <td style="padding: 10px; border-bottom: 1px solid #ddd;">${lead.notes}</td>
              </tr>
              ` : ''}
              <tr>
                <td style="padding: 10px; font-weight: bold;">Submitted At</td>
                <td style="padding: 10px;">${new Date(lead.submittedAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</td>
              </tr>
            </table>
          </div>
          
          <div style="background: #2d5a4a; color: white; padding: 15px; border-radius: 0 0 10px 10px; text-align: center;">
            <p style="margin: 0;">Call the customer now: <a href="tel:${lead.mobile}" style="color: #d4af37; font-weight: bold;">${lead.mobile}</a></p>
          </div>
          
          <p style="color: #666; font-size: 12px; text-align: center; margin-top: 20px;">
            This is an automated notification from Nesthome Lead System
          </p>
        </div>
      `
    });

    if (error) {
      console.error('❌ Email notification failed:', error);
      return false;
    }

    console.log('✅ Email notification sent:', data?.id);
    return true;
  } catch (error) {
    console.error('❌ Email notification error:', error);
    return false;
  }
}
