const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema({
    email: { type: String, required: true, lowercase: true },
    phone: { type: String },
    phoneOptIn: { type: Boolean, default: false },
    name: { type: String },
    message: { type: String },
    propertyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Property' },
    type: { type: String, enum: ['spec-sheet', 'contact', 'general'], default: 'general' },
    isVerified: { type: Boolean, default: false },
    verificationCode: { type: String },
    verificationCodeExpires: { type: Date },
    campaignCoreId: { type: String },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Lead', leadSchema);