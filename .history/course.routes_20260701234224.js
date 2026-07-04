const express = require('express');
const router = express.Router();
const {validationSchema} =require('./validationSchema');
const uSERROLES =require('./User_roles');
const allowedTo =require('./allowedTo');
const {
  getAllcourse,
  getCourse,
  addCourse,
  updateCourse,
  deleteCourse
} = require('./course.controller');
const verifytoken=require('./verifyToken');
router.route('/')
      .get(getAllcourse)
      .post(verifytoken, addCourse);

router.route('/:id')
      .get(getCourse)
      .patch(updateCourse)
      .delete(
          verifytoken,
          allowedTo(uSERROLES.ADMIN, uSERROLES.MANAGER),
          deleteCourse
      );
module.exports = router;
