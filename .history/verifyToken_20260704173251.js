const JWT = require('jsonwebtoken');
const httpStatusTest = require('./httpStatusTest');

const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            status: httpStatusTest.FAIL,
            message: 'Token is required'
        });
    }

    const token = authHeader.split(' ')[1];

    try {
        const currentUser = JWT.verify(token, process.env.JWT_SECRET);

        // احفظ بيانات المستخدم داخل الـ request
        req.currentuser = currentUser;

        next();

    } catch (err) {
        return res.status(401).json({
            status: httpStatusTest.FAIL,
            message: 'Invalid or expired token'
        });
    }
};

module.exports = verifyToken;