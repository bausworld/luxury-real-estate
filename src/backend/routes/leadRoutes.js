const express = require('express');
const router = express.Router();
const { requestAccess, verifyCode, submitContact, getAllLeads } = require('../controllers/leadController');
const { isAuthenticated } = require('../middleware/authMiddleware');

router.post('/request-access', requestAccess);
router.post('/verify-code', verifyCode);
router.post('/contact', submitContact);
router.get('/', isAuthenticated, getAllLeads);

module.exports = router;