const express = require('express');
const router = express.Router();

const {
  getAllcourse,
  getCourse,
  addCourse,
  updateCourse
} = require('../controllers/course.controller');

// GET ALL
router.get('/', getAllcourse);

// GET BY ID
router.get('/:courseId', getCourse);

// ADD
router.post('/', addCourse);

// UPDATE
router.put('/:courseId', updateCourse);

module.exports = router;
