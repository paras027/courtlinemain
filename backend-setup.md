# Backend Setup for Newsletter

## 1. Install required packages
```bash
npm install nodemailer
```

## 2. Add to your existing user routes file (or create new newsletter route):

```javascript
// In your existing routes/users.js or routes/index.js
const nodemailer = require('nodemailer');

// Newsletter signup endpoint
router.post('/newsletter-signup', async (req, res) => {
  try {
    const { email } = req.body;
    
    if (!email) {
      return res.status(400).json({ success: false, message: 'Email is required' });
    }

    // Create transporter
    const transporter = nodemailer.createTransporter({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER, // Your Gmail
        pass: process.env.EMAIL_PASS  // Your Gmail App Password
      }
    });

    // WhatsApp invite link
    const whatsappInviteLink = 'https://chat.whatsapp.com/YOUR_INVITE_LINK_HERE';

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Welcome to Courtline Community! 🎾',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #76B73A;">Welcome to Courtline! 🎾</h2>
          <p>Thank you for joining our community!</p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${whatsappInviteLink}" 
               style="background-color: #25D366; color: white; padding: 15px 30px; 
                      text-decoration: none; border-radius: 25px; font-weight: bold;">
              Join WhatsApp Group
            </a>
          </div>
          <p>See you on the court!</p>
          <p><strong>Team Courtline</strong></p>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    res.json({ success: true, message: 'Email sent successfully' });
    
  } catch (error) {
    console.error('Newsletter signup error:', error);
    res.status(500).json({ success: false, message: 'Failed to send email' });
  }
});
```

## 3. Add to your .env file:
```
EMAIL_USER=your-gmail@gmail.com
EMAIL_PASS=your-app-password
```

## 4. Get Gmail App Password:
1. Go to Google Account settings
2. Enable 2-factor authentication
3. Generate App Password for "Mail"
4. Use that password in EMAIL_PASS

## 5. Replace WhatsApp link:
Replace `YOUR_INVITE_LINK_HERE` with your actual WhatsApp group invite link.