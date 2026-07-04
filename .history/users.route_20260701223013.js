const express =require('express');
const router =express.Router();
const usersController =require('./users.controller');
const verifyToken =require('./verifyToken');
const { validationResult } = require('express-validator');
//get all users
// register
//login

router.route('/')
             .get(usersController. getAllUsers)
             .post(verifyToken,validationSchema(),usersController)
             
router.route('/register')
                 .post(usersController.register)
router.route('/login')
                 .post(usersController.login)

module.exports =router;