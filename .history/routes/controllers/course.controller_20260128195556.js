const Course = require('../models/Course');


const { validationResult } = require('express-validator');

const Course =[
    {
        id:"1",
        title:"javaScript"
        ,price:"12500"
    },
    
    {
        id:"2",
        title:"java_Programing"
        ,price:"5000"
    }
]
// GET ALL
const getAllcourse = async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
};

// GET BY ID
// GET BY ID
const getCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id); // بدل courseId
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

// UPDATE COURSE
const updateCourse = async (req, res) => {
  try {
    // استخدام req.params.id لأنه اسم الباراميتر في الراوتر غالباً
    const updatedCourse = await Course.findByIdAndUpdate(
      req.params.id, // تأكد إن الراوتر عامل /:id
      req.body,
      { new: true } // ده يخلي الميثود ترجّعلك الـ document بعد التعديل
    );

    // لو مفيش course بالـ id ده
    if (!updatedCourse) {
      return res.status(404).json({ msg: "Course not found" });
    }

    // لو نجح التحديث، رجع الـ updated course
    res.json(updatedCourse);
  } catch (error) {
    // لو الـ id مش صحيح أو حصل خطأ
    res.status(400).json({ msg: "Invalid id", error: error.message });
  }
};


module.exports = {
  getAllcourse,
  getCourse,
  addCourse,
  updateCourse
};
