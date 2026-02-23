require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');
const rateLimit = require('express-rate-limit');

const authRoutes = require('./routes/authRoutes');
const propertyRoutes = require('./routes/propertyRoutes');
const leadRoutes = require('./routes/leadRoutes');
const pageRoutes = require('./routes/pageRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Rate limiting
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });

// Middleware
app.use(cors());
app.use(limiter);
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Frontend page routes (must come before static to avoid /admin/ directory redirect)
app.get('/', (req, res) => res.sendFile(path.join(__dirname, '../frontend/pages/index.html')));
app.get('/contact', (req, res) => res.sendFile(path.join(__dirname, '../frontend/pages/contact.html')));
app.get('/spec-sheet', (req, res) => res.sendFile(path.join(__dirname, '../frontend/pages/spec-sheet.html')));
app.get('/admin', (req, res) => res.sendFile(path.join(__dirname, '../frontend/admin/panel.html')));
app.get('/admin/editor', (req, res) => res.sendFile(path.join(__dirname, '../frontend/admin/editor.html')));

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/properties', propertyRoutes);
app.use('/api/leads', leadRoutes);
app.use('/api/pages', pageRoutes);

// Static: frontend + uploads + videos
app.use(express.static(path.join(__dirname, '../frontend')));
app.use('/uploads', express.static(path.join(__dirname, '../../uploads')));
app.use('/videos', express.static(path.join(__dirname, '../frontend/videos')));

app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
    console.log(`📋 Admin panel:  http://localhost:${PORT}/admin`);
    console.log(`🎨 GrapesJS:     http://localhost:${PORT}/admin/editor`);
});