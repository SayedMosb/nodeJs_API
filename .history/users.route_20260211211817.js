const express =require('express');
const { validationResult } = require('express-validator');
const router =express.Router();
//get all users
// register
//login

router.route('/')
             .get(courseController. getAllcourse)
             .post(validationSchema(),courseController.addCourse);


module.exports =router;