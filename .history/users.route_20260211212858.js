const express =require('express');
const { validationResult } = require('express-validator');
const router =express.Router();
const usersController =require('./users.controller');
//get all users
// register
//login

router.route('/')
             .get(usersController. getAllcourse)
             
router.route('./register')
                 .post(usersController.register)
router.route('./register')
                 .post(usersController.register)
module.exports =router;