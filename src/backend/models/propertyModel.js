const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    location: { type: String, required: true },
    images: [{ type: String }],
    specSheetUrl: { type: String },
    scrapedData: { type: Object },
    attributes: {
        bedrooms: { type: Number },
        bathrooms: { type: Number },
        area: { type: Number },
        yearBuilt: { type: Number },
        propertyType: { type: String },
        capRate: { type: String },
        roi: { type: String },
        amenities: [String]
    },
    isActive: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

propertySchema.pre('save', function(next) { this.updatedAt = Date.now();
    next(); });

module.exports = mongoose.model('Property', propertySchema);