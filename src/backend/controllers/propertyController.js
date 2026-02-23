const { Properties } = require('../services/airtableService');
const { scrapePropertyData } = require('../services/scraperService');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// ── Multer setup ──────────────────────────────────────────────────────────────
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = path.join(__dirname, '../../../uploads');
        if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g, '-'));
    }
});
exports.upload = multer({
    storage,
    limits: { fileSize: 10 * 1024 * 1024 },
    fileFilter: (req, file, cb) => { cb(null, /^image/.test(file.mimetype)); }
});

// ── Get all properties ────────────────────────────────────────────────────────
exports.getAllProperties = async (req, res) => {
    try {
        const activeOnly = req.query.all !== 'true';
        const raw = await Properties.getAll(activeOnly);
        res.json(raw.map(normalizeProperty));
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// ── Get single property ───────────────────────────────────────────────────────
exports.getPropertyById = async (req, res) => {
    try {
        const property = await Properties.getById(req.params.id);
        if (!property) return res.status(404).json({ message: 'Property not found' });
        res.json(normalizeProperty(property));
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// ── Add property ──────────────────────────────────────────────────────────────
exports.addProperty = async (req, res) => {
    try {
        const data = JSON.parse(req.body.data || '{}');
        const imageUrls = (req.files || []).map(f =>
            ({ url: `${process.env.APP_URL}/uploads/${f.filename}` })
        );
        const property = await Properties.create(buildFields(data, imageUrls));
        res.status(201).json({ success: true, property: normalizeProperty(property) });
    } catch (err) {
        res.status(500).json({ message: 'Error creating property', error: err.message });
    }
};

// ── Edit property ─────────────────────────────────────────────────────────────
exports.editProperty = async (req, res) => {
    try {
        const data = req.body.data ? JSON.parse(req.body.data) : req.body;
        const newImages = (req.files || []).map(f =>
            ({ url: `${process.env.APP_URL}/uploads/${f.filename}` })
        );
        const existing = await Properties.getById(req.params.id);
        if (!existing) return res.status(404).json({ message: 'Property not found' });
        const allImages = newImages.length
            ? [...(existing.Images || []), ...newImages]
            : (existing.Images || []);
        const property = await Properties.update(req.params.id, buildFields(data, allImages));
        res.json({ success: true, property: normalizeProperty(property) });
    } catch (err) {
        res.status(500).json({ message: 'Error updating property', error: err.message });
    }
};

// ── Delete property ───────────────────────────────────────────────────────────
exports.deleteProperty = async (req, res) => {
    try {
        await Properties.delete(req.params.id);
        res.json({ success: true, message: 'Property deleted' });
    } catch (err) {
        res.status(500).json({ message: 'Error deleting property', error: err.message });
    }
};

// ── Scrape property ───────────────────────────────────────────────────────────
exports.scrapeProperty = async (req, res) => {
    try {
        const { url } = req.body;
        if (!url) return res.status(400).json({ message: 'URL is required' });
        const data = await scrapePropertyData(url);
        res.json({ success: true, data });
    } catch (err) {
        res.status(500).json({ message: 'Scraping failed', error: err.message });
    }
};

// ── Helpers ───────────────────────────────────────────────────────────────────
function buildFields(data, images) {
    const f = {};
    if (data.title)       f['Title']        = data.title;
    if (data.price)       f['Price']        = Number(data.price);
    if (data.location)    f['Location']     = data.location;
    if (data.description) f['Description']  = data.description;
    if (data.isActive   !== undefined) f['IsActive']   = data.isActive;
    if (data.isFeatured !== undefined) f['IsFeatured'] = data.isFeatured;
    if (data.scrapedData) f['ScrapedData']  = JSON.stringify(data.scrapedData);
    if (data.attributes) {
        const a = data.attributes;
        if (a.propertyType) f['PropertyType']  = a.propertyType;
        if (a.bedrooms)     f['Bedrooms']      = Number(a.bedrooms);
        if (a.bathrooms)    f['Bathrooms']     = Number(a.bathrooms);
        if (a.area)         f['SquareFootage'] = Number(a.area);
        if (a.yearBuilt)    f['YearBuilt']     = Number(a.yearBuilt);
        if (a.capRate)      f['CapRate']       = a.capRate;
        if (a.roi)          f['ROI']           = a.roi;
        if (a.amenities && a.amenities.length) f['Amenities'] = a.amenities;
    }
    if (images && images.length) f['Images'] = images;
    return f;
}

function normalizeProperty(p) {
    return {
        _id:         p.id,
        title:       p.Title       || '',
        price:       p.Price       || 0,
        location:    p.Location    || '',
        description: p.Description || '',
        isActive:    p.IsActive    || false,
        isFeatured:  p.IsFeatured  || false,
        scrapedData: p.ScrapedData ? (() => { try { return JSON.parse(p.ScrapedData); } catch (e) { return null; } })() : null,
        images:      (p.Images || []).map(img => img.url || img),
        attributes: {
            propertyType: p.PropertyType  || '',
            bedrooms:     p.Bedrooms      || null,
            bathrooms:    p.Bathrooms     || null,
            area:         p.SquareFootage || null,
            yearBuilt:    p.YearBuilt     || null,
            capRate:      p.CapRate       || '',
            roi:          p.ROI           || '',
            amenities:    p.Amenities     || []
        },
        createdAt: p.CreatedAt || new Date().toISOString()
    };
}
