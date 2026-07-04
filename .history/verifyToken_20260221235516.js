const JWT = require('jsonwebtoken');
const httpStatusTest = require('./httpStatusTest');

const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'] || req.headers['Authorization'];

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        status: httpStatusTest.FAIL,
        message: 'No token provided or invalid format'
      });
    }

    const token = authHeader.split(' ')[1];

    // تحقق من صحة التوكن
    const decodedToken = JWT.verify(token, process.env.JWT_SECRET);
    console.log('decodedToken:', decodedToken);

    req.user = decodedToken; // حفظ بيانات المستخدم لفوورارات محمية
    next();
  } catch (err) {
    return res.status(401).json({
      status: httpStatusTest.FAIL,
      message: 'Invalid or expired token'
    });
  }
};

module.exports = verifyToken;