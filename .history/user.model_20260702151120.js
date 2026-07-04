const mongoose =require('mongoose');
const validator =require('validator');
const { uSERROLES } = require('./User_roles');
const userSchema =new mongoose.Schema({
    firstName:{
        type:String,
        required:true
    },
    lastName:{
        type:String,
        required:true

    },
    email:{
        type:String,
        required:true,
        unique:true,
        validate:[validator.isEmail,'filed must be a valid email address']
    },
    password:{
        type:String,
        required:true,
        minlength:6
    },
    token:{
        type:String
    },
    role:{
        type:String, // [user || admin || manager]
        enum:[uSERROLES.USER,uSERROLES.MANAGER,uSERROLES.ADMIN],
        default:uSERROLES.USER
    }
    ,avatar:{
        type:String,
        default:'./uploads/ICPC.png'
    }
})
module.exports =mongoose.model('User',userSchema);