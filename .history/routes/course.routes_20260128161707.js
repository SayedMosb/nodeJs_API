const express = require('express');
const router = express.Router();

const {
  getAllcourse,
  getCourse,
  addCourse,
  updateCourse
} = require('../controllers/course.controller');

router.get('/', getAllcourse);
router.get('/:courseId', getCourse);
router.post('/', addCourse);
router.put('/:courseId', updateCourse);

module.exports = router;
