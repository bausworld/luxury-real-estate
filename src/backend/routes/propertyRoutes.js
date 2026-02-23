const express = require('express');
const router = express.Router();
const pc = require('../controllers/propertyController');
const { isAuthenticated } = require('../middleware/authMiddleware');

router.get('/', pc.getAllProperties);
router.get('/:id', pc.getPropertyById);
router.post('/scrape', isAuthenticated, pc.scrapeProperty);
router.post('/', isAuthenticated, pc.upload.array('images', 20), pc.addProperty);
router.put('/:id', isAuthenticated, pc.upload.array('images', 20), pc.editProperty);
router.delete('/:id', isAuthenticated, pc.deleteProperty);

module.exports = router;