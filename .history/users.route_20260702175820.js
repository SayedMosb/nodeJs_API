const express =require('express');
const router =express.Router();
const usersController =require('./users.controller');
const verifyToken =require('./verifyToken');
//get all users
// register
//login
const multer = require('multer');
const upload = multer({dest:'uploads/'});

router.route('/')
             .get(usersController. getAllUsers)
             
router.route('/register')
                 .post(upload.single('avatar'),usersController.register)
router.route('/login')
                 .post(usersController.login)
module.exports =router;