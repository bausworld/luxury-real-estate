const jwt = require('jsonwebtoken');

// Admin login only — credentials stored in .env
exports.login = async(req, res) => {
    const { username, password } = req.body;
    try {
        if (
            username === process.env.ADMIN_USERNAME &&
            password === process.env.ADMIN_PASSWORD
        ) {
            const token = jwt.sign({ username, isAdmin: true },
                process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
            );
            return res.status(200).json({ success: true, token });
        }
        return res.status(401).json({ success: false, message: 'Invalid credentials' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error', error: error.message });
    }
};

exports.verifyToken = (req, res) => {
    res.status(200).json({ success: true, message: 'Token valid' });
};