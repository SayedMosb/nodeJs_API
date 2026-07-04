const Course = require('../models/Course');
const { validationResult } = require('express-validator');

// GET ALL
const getAllcourse = async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (error) {
    res.status(500).json({ msg: "server error" });
  }
};

// GET BY ID
const getCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.courseId);
    if (!course) {
      return res.status(404).json({ msg: "course not found" });
    }
    res.json(course);
  } catch (error) {
    res.status(400).json({ msg: "invalid id" });
  }
};

// ADD
const addCourse = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json(errors.array());
  }

  const newCourse = new Course(req.body);
  await newCourse.save();

  res.status(201).json(newCourse);
};

// UPDATE
const updateCourse = async (req, res) => {
  try {
    const updatedCourse = await Course.findByIdAndUpdate(
      req.params.courseId,
      req.body,
      { new: true }
    );

    if (!updatedCourse) {
      return res.status(404).json({ msg: "course not found" });
    }

    res.json(updatedCourse);
  } catch (error) {
    res.status(400).json({ msg: "invalid id" });
  }
};

module.exports = {
  getAllcourse,
  getCourse,
  addCourse,
  updateCourse
};
