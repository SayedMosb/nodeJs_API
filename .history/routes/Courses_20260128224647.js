const express = require('express');
const router = express.Router();

const {
  getAllcourse,
  getCourse,
  addCourse,
  updateCourse,
  deleteCourse
} = require('./course.controller');

router.get('/', getAllcourse);
router.get('/:id', getCourse);
router.post('/', addCourse);
router.put('/:id', updateCourse);
router.delete('/:id', deleteCourse);

module.exports = router;
