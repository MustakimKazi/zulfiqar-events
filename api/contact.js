import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  // CORS Headers
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  // Handle preflight request
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  const { name, mobile, eventType, eventDate, location, message } = req.body;

  if (!name || !mobile || !eventType) {
    return res.status(400).json({ success: false, error: 'Name, Mobile, and Event Type are required.' });
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const htmlEmail = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #fafaf9; border-radius: 12px; overflow: hidden;">
      <!-- Header -->
      <div style="background: linear-gradient(135deg, #c8102e 0%, #e83e5c 100%); padding: 30px; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 24px;">🎉 New Event Inquiry</h1>
        <p style="color: rgba(255,255,255,0.8); margin: 8px 0 0; font-size: 14px;">Zulfiqar Events — Lead from Website</p>
      </div>
      <!-- Body -->
      <div style="padding: 30px; background: white;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #f0f0f0; color: #888; font-size: 13px; width: 140px;">Full Name</td>
            <td style="padding: 12px 0; border-bottom: 1px solid #f0f0f0; font-weight: 600; font-size: 15px;">${name}</td>
          </tr>
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #f0f0f0; color: #888; font-size: 13px;">Mobile Number</td>
            <td style="padding: 12px 0; border-bottom: 1px solid #f0f0f0; font-weight: 600; font-size: 15px;">
              <a href="tel:+91${mobile}" style="color: #c8102e; text-decoration: none;">+91 ${mobile}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #f0f0f0; color: #888; font-size: 13px;">Event Type</td>
            <td style="padding: 12px 0; border-bottom: 1px solid #f0f0f0; font-weight: 600; font-size: 15px;">${eventType}</td>
          </tr>
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #f0f0f0; color: #888; font-size: 13px;">Event Date</td>
            <td style="padding: 12px 0; border-bottom: 1px solid #f0f0f0; font-weight: 600; font-size: 15px;">${eventDate || 'Not specified'}</td>
          </tr>
          <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #f0f0f0; color: #888; font-size: 13px;">Location / Venue</td>
            <td style="padding: 12px 0; border-bottom: 1px solid #f0f0f0; font-weight: 600; font-size: 15px;">${location || 'Not specified'}</td>
          </tr>
          <tr>
            <td style="padding: 12px 0; color: #888; font-size: 13px; vertical-align: top;">Message</td>
            <td style="padding: 12px 0; font-size: 15px; line-height: 1.6;">${message || 'No additional message'}</td>
          </tr>
        </table>
      </div>
      <!-- Quick Action Buttons -->
      <div style="padding: 20px 30px; background: #f8f8f8; text-align: center;">
        <a href="tel:+91${mobile}" style="display: inline-block; background: #c8102e; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 14px; margin: 4px;">
          📞 Call ${name}
        </a>
        <a href="https://wa.me/91${mobile}?text=Hi%20${encodeURIComponent(name)}%2C%20thank%20you%20for%20contacting%20Zulfiqar%20Events!%20We%20received%20your%20inquiry%20for%20${encodeURIComponent(eventType)}.%20Let's%20discuss%20further." style="display: inline-block; background: #25D366; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 14px; margin: 4px;">
          💬 WhatsApp ${name}
        </a>
      </div>
      <!-- Footer -->
      <div style="padding: 16px 30px; text-align: center; color: #999; font-size: 12px;">
        Sent from zulfiqarevents.com contact form · ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
      </div>
    </div>
  `;

  const mailOptions = {
    from: `"Zulfiqar Events Website" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_TO,
    subject: `🎉 New ${eventType} Inquiry from ${name} — Zulfiqar Events`,
    html: htmlEmail,
    replyTo: process.env.EMAIL_USER,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ success: true, message: 'Inquiry sent successfully!' });
  } catch (error) {
    console.error('❌ Email send failed:', error.message);
    res.status(500).json({ success: false, error: 'Failed to send email.' });
  }
}
