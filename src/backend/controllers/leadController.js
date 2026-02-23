const { Leads } = require('../services/airtableService');
const { sendVerificationCode } = require('../services/emailService');
const campaignCoreService = require('../services/campaignCoreService');
const jwt = require('jsonwebtoken');

exports.requestAccess = async (req, res) => {
    const { email, phone, phoneOptIn, propertyId } = req.body;
    if (!email) return res.status(400).json({ message: 'Email is required' });
    try {
        const code = Math.floor(100000 + Math.random() * 900000).toString();
        const expires = new Date(Date.now() + 15 * 60 * 1000).toISOString();
        const existing = await Leads.findByEmail(email);
        if (existing) {
            await Leads.update(existing.id, {
                VerificationCode: code,
                VerificationCodeExpires: expires,
                IsVerified: false,
                ...(phone && { Phone: phone }),
                ...(phoneOptIn !== undefined && { PhoneOptIn: phoneOptIn })
            });
        } else {
            await Leads.create({
                Email: email,
                Phone: phone || '',
                PhoneOptIn: phoneOptIn || false,
                Type: 'spec-sheet',
                IsVerified: false,
                VerificationCode: code,
                VerificationCodeExpires: expires,
                ...(propertyId && { PropertyID: [propertyId] })
            });
        }
        await sendVerificationCode(email, code);
        res.status(200).json({ success: true, message: 'Verification code sent to your email' });
    } catch (error) {
        console.error('requestAccess error:', error.message);
        res.status(500).json({ message: 'Error processing request', error: error.message });
    }
};

exports.verifyCode = async (req, res) => {
    const { email, code, propertyId } = req.body;
    if (!email || !code) return res.status(400).json({ message: 'Email and code are required' });
    try {
        const lead = await Leads.findByEmail(email);
        if (!lead) return res.status(404).json({ message: 'No request found for this email' });
        if (lead.VerificationCode !== code) return res.status(400).json({ message: 'Invalid verification code' });
        if (new Date() > new Date(lead.VerificationCodeExpires)) {
            return res.status(400).json({ message: 'Code expired. Please request a new one.' });
        }
        await Leads.update(lead.id, {
            IsVerified: true,
            VerificationCode: '',
            VerificationCodeExpires: ''
        });
        campaignCoreService.addSubscriber(lead.Email, lead.Phone, lead.PhoneOptIn)
            .catch(err => console.error('CampaignCore error:', err.message));
        const accessToken = jwt.sign(
            { email, propertyId, access: 'spec-sheet' },
            process.env.JWT_SECRET,
            { expiresIn: '2h' }
        );
        res.status(200).json({ success: true, accessToken });
    } catch (error) {
        res.status(500).json({ message: 'Verification error', error: error.message });
    }
};

exports.submitContact = async (req, res) => {
    const { name, email, phone, phoneOptIn, message } = req.body;
    if (!email) return res.status(400).json({ message: 'Email is required' });
    try {
        await Leads.create({
            Email: email,
            Name: name || '',
            Phone: phone || '',
            PhoneOptIn: phoneOptIn || false,
            Message: message || '',
            Type: 'contact',
            IsVerified: true
        });
        campaignCoreService.addSubscriber(email, phone, phoneOptIn)
            .catch(err => console.error('CampaignCore error:', err.message));
        res.status(200).json({ success: true, message: 'Message received! We will be in touch.' });
    } catch (error) {
        res.status(500).json({ message: 'Error submitting contact', error: error.message });
    }
};

exports.getAllLeads = async (req, res) => {
    try {
        const leads = await Leads.getAll();
        res.status(200).json(leads);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching leads', error: error.message });
    }
};
