const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors()); // Allow all origins (Vercel and localhost)
app.use(express.json());

// Nodemailer transporter (Gmail)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Verify transporter on startup
transporter.verify((error) => {
  if (error) {
    console.error('❌ Email transporter verification failed:', error.message);
    console.log('💡 Make sure you have set a valid Gmail App Password in server/.env');
  } else {
    console.log('✅ Email server is ready to send messages');
  }
});

// ─── API: Contact Form Submission ────────────────────────────────────────────
app.post('/api/contact', async (req, res) => {
  const { name, mobile, eventType, eventDate, location, message } = req.body;

  // Validation
  if (!name || !mobile || !eventType) {
    return res.status(400).json({ success: false, error: 'Name, Mobile, and Event Type are required.' });
  }

  // Build a beautiful HTML email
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
    console.log(`✅ Email sent for lead: ${name} (${mobile}) — ${eventType}`);
    res.json({ success: true, message: 'Inquiry sent successfully!' });
  } catch (error) {
    console.error('❌ Email send failed:', error.message);
    res.status(500).json({ success: false, error: 'Failed to send email. Please try calling us directly.' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'Zulfiqar Events API' });
});

app.listen(PORT, () => {
  console.log(`\n🚀 Zulfiqar Events API running on http://localhost:${PORT}`);
  console.log(`📧 Emails will be sent to: ${process.env.EMAIL_TO}`);
  console.log(`📱 WhatsApp number: 9373209203\n`);
});
