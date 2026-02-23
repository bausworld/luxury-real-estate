const express = require('express');
const router = express.Router();
const { Pages } = require('../services/airtableService');
const { isAuthenticated } = require('../middleware/authMiddleware');

// Save a page from GrapesJS editor
router.post('/save', isAuthenticated, async (req, res) => {
    const { pageName, html, css } = req.body;
    if (!pageName || !html) return res.status(400).json({ message: 'pageName and html required' });
    try {
        const saved = await Pages.save(pageName, html, css || '');
        res.status(200).json({ success: true, page: saved });
    } catch (error) {
        res.status(500).json({ message: 'Error saving page', error: error.message });
    }
});

// Load a saved page (used by GrapesJS editor + live serving)
router.get('/:pageName', isAuthenticated, async (req, res) => {
    try {
        const page = await Pages.getByName(req.params.pageName);
        res.status(200).json({ success: true, page: page || null });
    } catch (error) {
        res.status(500).json({ message: 'Error loading page', error: error.message });
    }
});

module.exports = router;
