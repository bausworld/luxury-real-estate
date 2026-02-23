const jwt = require('jsonwebtoken');

exports.isAuthenticated = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.status(401).json({ message: 'No token provided' });
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) return res.status(401).json({ message: 'Token invalid or expired' });
        if (!decoded.isAdmin) return res.status(403).json({ message: 'Admin access required' });
        req.admin = decoded;
        next();
    });
};

exports.verifySpecSheetAccess = (req, res, next) => {
    const token = req.headers['x-access-token'] || req.query.token;
    if (!token) return res.status(401).json({ message: 'Access token required' });
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) return res.status(401).json({ message: 'Invalid or expired access token' });
        if (decoded.access !== 'spec-sheet') return res.status(403).json({ message: 'Invalid token type' });
        req.leadAccess = decoded;
        next();
    });
};