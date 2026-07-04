const JWT = require('jsonwebtoken');
const httpStatusTest = require('./httpStatusTest');
const { options } = require('./users.route');

const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'] || req.headers['Authorization'];

    // لو مفيش Authorization أو مش بالبنية الصحيحة
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        status: httpStatusTest.FAIL,
        message: 'No token provided or invalid format'
      });
    }

    // استخراج التوكن
    const token = authHeader.split(' ')[1];
    const decodetoken=JWT.verify(token,process.env.JWT_SECRET_KEY,options);
    console.log('decodetoken', decodetoken);

    // تحقق من صحة التوكن
    const decoded = JWT.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // حفظ بيانات المستخدم المفككة من التوكن

    next();
  } catch (err) {
    return res.status(401).json({
      status: httpStatusTest.FAIL,
      message: 'Invalid or expired token'
    });
  }
};

module.exports = verifyToken;