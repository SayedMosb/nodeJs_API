const appError = require("./appError");

module.exports =(...roles)=>{
     console.log('roles:',roles);
    return (req , res ,next)=>{
     if (!roles.includes(req.currentuser.role)) {
    return next(appError.create('This role is not allowed', 403));
}
     next();
    }
}