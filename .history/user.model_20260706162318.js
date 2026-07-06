const mongoose = require('mongoose');
const validator = require('validator');
const { USERROLES } = require('./User_roles');

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        validate: [validator.isEmail, 'Please enter a valid email']
    },

    grade: {
        type: String,
        required: true,
        enum: [
            'الفرقه الاولي',
            'الفرقه الثانيه',
            'الفرقه الثالثه',
            'الفرقه الرابعه',
            'دراسات عليا',
            'الدكتوراه'
        ]
    },
  section:{
     type:String,
     default:'حاسبات'
  },
    password: {
        type: String,
        required: true,
        minlength: 6
    },

    token: {
        type: String
    },

  role: {
    type: String,
    enum: [
        USERROLES.ADMIN,
        USERROLES.USER
    ],
    default: USERROLES.USER
},

    avatar: {
        type: String,
        default: 'uploads/ICPC.png'
    }

}, {
    timestamps: true
});

module.exports = mongoose.model('User', userSchema);