const express = require('express');
const router = express.Router();
const { placeholder } = require('../controllers/userController');

router.get('/', placeholder);

module.exports = router;