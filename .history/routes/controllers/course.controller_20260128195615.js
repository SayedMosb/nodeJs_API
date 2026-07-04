const Course = require('../models/Course');


const { validationResult } = require('express-validator');

let courses = [
    { id: "1", title: "javaScript", price: "12500" },
    { id: "2", title: "java_Programing", price: "5000" }
];

// GET ALL
const getAllcourse = (req, res) => {
  res.json(courses);
};

// GET BY ID
const getCourse = (req, res) => {
  const course = courses.find(c => c.id === req.params.id);
  if (!course) {
    return res.status(404).json({ msg: "course not found" });
  }
  res.json(course);
};

// ADD
const addCourse = (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json(errors.array());
  }

  const newCourse = {
    id: (courses.length + 1).toString(),
    ...req.body
  };
  courses.push(newCourse);
  res.status(201).json(newCourse);
};

// UPDATE
const updateCourse = (req, res) => {
  const index = courses.findIndex(c => c.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ msg: "Course not found" });
  }

  courses[index] = { ...courses[index], ...req.body };
  res.json(courses[index]);
};

module.exports = {
  getAllcourse,
  getCourse,
  addCourse,
  updateCourse
};
