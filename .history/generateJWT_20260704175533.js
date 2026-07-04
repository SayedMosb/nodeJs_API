const jwt =require('jsonwebtoken');
module.exports =async(payload)=>{
   const token = JWT.sign({id: user._id,email: user.email,role: user.role},process.env.JWT_SECRET,{expiresIn: '1h'});
    return token;
}