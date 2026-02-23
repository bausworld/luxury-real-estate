const nodemailer = require('nodemailer');

const smtpConfigured = process.env.EMAIL_USER &&
    !process.env.EMAIL_USER.includes('your_email') &&
    process.env.EMAIL_PASS &&
    !process.env.EMAIL_PASS.includes('your_email');

const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: parseInt(process.env.EMAIL_PORT) || 587,
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

exports.sendVerificationCode = async(to, code) => {
    if (!smtpConfigured) {
        console.log(`\n📧 [DEV MODE — EMAIL NOT SENT]`);
        console.log(`   To: ${to}`);
        console.log(`   Verification Code: ${code}\n`);
        return Promise.resolve();
    }
    return transporter.sendMail({
        from: `"${process.env.APP_NAME}" <${process.env.EMAIL_USER}>`,
        to,
        subject: 'Your Verification Code — Access Property Spec Sheet',
        html: `
        <div style="font-family:Arial,sans-serif;max-width:500px;margin:auto;background:#111;color:#f0f0f0;padding:40px;border-radius:8px;">
            <h2 style="color:#C0C0C0;text-align:center;">${process.env.APP_NAME}</h2>
            <p style="text-align:center;font-size:16px;">Your verification code is:</p>
            <div style="text-align:center;margin:30px 0;">
                <span style="font-size:42px;font-weight:bold;letter-spacing:10px;color:#C0C0C0;">${code}</span>
            </div>
            <p style="text-align:center;color:#888;font-size:13px;">This code expires in 15 minutes.</p>
        </div>`
    });
};

exports.sendContactNotification = async(data) => {
    return transporter.sendMail({
        from: `"${process.env.APP_NAME}" <${process.env.EMAIL_USER}>`,
        to: process.env.EMAIL_USER,
        subject: `New Contact Form: ${data.name}`,
        html: `
        <div style="font-family:Arial,sans-serif;padding:20px;">
            <h2>New Lead from Contact Form</h2>
            <p><strong>Name:</strong> ${data.name}</p>
            <p><strong>Email:</strong> ${data.email}</p>
            <p><strong>Phone:</strong> ${data.phone || 'Not provided'}</p>
            <p><strong>Message:</strong> ${data.message}</p>
        </div>`
    });
};