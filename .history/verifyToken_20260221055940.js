


const verifyToken = async(req,res,next)=>{
    const authHeader =req.headers['Authorization']||req.headers['authorization'];
    const token =authHeader.split(' ')[1];
    console.log('token',token);
    next();

}

module.exports =verifyToken;