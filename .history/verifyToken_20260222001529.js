const JWT = require('jsonwebtoken');
const httpStatusTest = require('./httpStatusTest');

const verifyToken = (req, res, next) => {
     const authHeader = req.headers['authorization'] || req.headers['Authorization'];
     
     const token =authHeader.split(' ')[1];


  try {
    JWT.verify(token,process.env.JWT_SECRET_KEY);
    next();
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