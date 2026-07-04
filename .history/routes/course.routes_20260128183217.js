const express = require('express');
const router = express.Router();
const courseController = require('../controllers/course.controller');

router.get('/:id', courseController.getCourse); // لاحظ الاسم اللي في الكنترولر

module.exports = router;
