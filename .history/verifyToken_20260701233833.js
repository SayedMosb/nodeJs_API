const JWT = require('jsonwebtoken');
const httpStatusTest = require('./httpStatusTest');

const verifyToken = (req, res, next) => {
     const authHeader = req.headers['authorization'] || req.headers['Authorization'];
     
     if(!authHeader){
        return res.status(401).json('token is required');
     }
     const token =authHeader.split(' ')[1];


  try {
    const decodedToken = JWT.verify(token, process.env.JWT_SECRET);
    console.log("current token ",decodedToken);
     
    next();

  } catch (err) {
    return res.status(401).json({
      status: httpStatusTest.FAIL,
      message: 'Invalid or expired token'
    });
  }
};

module.exports = verifyToken;