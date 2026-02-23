const express = require('express');
const router = express.Router();
const { login, verifyToken } = require('../controllers/authController');
const { isAuthenticated } = require('../middleware/authMiddleware');

router.post('/login', login);
router.get('/verify', isAuthenticated, verifyToken);

module.exports = router;