const express =require('express');
const router =express.Router();
const usersController =require('./users.controller');
const couresController =require('./course.controller');
const verifyToken =require('./verifyToken');
const { validationResult } = require('express-validator');
//get all users
// register
//login

router.route('/')
             .get(usersController. getAllUsers)
             .post(verifyToken,validationSchema(),couresController.addCourse);
             
router.route('/register')
                 .post(usersController.register)
router.route('/login')
                 .post(usersController.login)

module.exports =router;