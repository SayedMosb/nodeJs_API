const express = require('express');
const router = express.Router();
const courseController = require('../controllers/course.controller');

// GET all courses
router.get('/', courseController.getAllcourse);

// GET course by ID
router.get('/:id', courseController.getCourse);

// ADD new course
router.post('/', courseController.addCourse);

// UPDATE course by ID
router.put('/:id', courseController.updateCourse);

// لو عايز DELETE
// router.delete('/:id', courseController.deleteCourse);

module.exports = router;
