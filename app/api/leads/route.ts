import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

async function sendEmailNotification(lead: any) {
  try {
    console.log('📧 Preparing to send email...');
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const bossEmail = process.env.BOSS_EMAIL || process.env.SMTP_USER;
    console.log('📧 Sending email to:', bossEmail);

    const mailOptions = {
      from: process.env.SMTP_USER,
      to: bossEmail,
      subject: `New Lead: ${lead.name} - Sobha OneWorld`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #C9A86A; border-bottom: 2px solid #C9A86A; padding-bottom: 10px;">🎉 New Lead Received - Sobha OneWorld</h2>
          <p><strong>Name:</strong> ${lead.name}</p>
          <p><strong>Phone:</strong> <a href="tel:${lead.phone}">${lead.phone}</a></p>
          <p><strong>Email:</strong> ${lead.email || 'N/A'}</p>
          <p><strong>Budget:</strong> ${lead.budget || 'N/A'}</p>
          <p><strong>Configuration:</strong> ${lead.configuration || 'N/A'}</p>
          <p><strong>Timeline:</strong> ${lead.buyingTimeline || 'N/A'}</p>
          <p><strong>Type:</strong> ${lead.type || 'lead'}</p>
          <p><strong>UTM Source:</strong> ${lead.utm_source || 'N/A'}</p>
          <p><strong>UTM Campaign:</strong> ${lead.utm_campaign || 'N/A'}</p>
          <div style="margin-top: 20px; padding: 15px; background: #f8f8f8; border-radius: 8px;">
            <p><strong>Quick Actions:</strong></p>
            <p>📞 <a href="tel:${lead.phone}" style="color: #C9A86A; text-decoration: none;">Call ${lead.name}</a></p>
            <p>💬 <a href="https://wa.me/${lead.phone.replace(/\D/g, '')}" style="color: #C9A86A; text-decoration: none;">WhatsApp ${lead.name}</a></p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log('✅ Email sent successfully!');
  } catch (error) {
    console.error('❌ Email error:', error);
  }
}

export async function POST(request: Request) {
  try {
    const lead = await request.json();
    console.log('📝 New Lead Received:', lead);
    
    // Run background tasks immediately without waiting for completion
    (async () => {
      try {
        await sendEmailNotification(lead);
        console.log('✅ All background tasks completed successfully');
      } catch (bgError) {
        console.error('❌ Background task error:', bgError);
      }
    })();

    // Return success immediately without waiting for background tasks
    return NextResponse.json({ success: true, lead });
  } catch (error) {
    console.error('❌ Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
