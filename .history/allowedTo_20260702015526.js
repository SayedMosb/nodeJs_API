const appError = require("./appError");

module.exports =(...roles)=>{
     console.log('roles ',roles);
    return (req , res ,next)=>{
      if(!roles.includes(req.currentuser.roles)){
            return next(appError.create('this roles is not await',404,))
      }

          next();
    }
}