const Course = require('./course.model');
const { validationResult } = require('express-validator');
const httpStatusTest =require('./httpStatusTest');
const appError =require('./appError');
const asyncWrapper = require('./asyncWapper');

// GET ALL
const getAllcourse = async (req, res) => {
  try {
    
    const query=req.query;
    console.log("query: ",query);
    const limit =Number(query.limit) ||10;
    const page =Number(query.page) || 1;
    const skip =(page - 1)*limit;
   const courses = await Course.find({});

    res.status(200).json({status:httpStatusTest.SUCCESS,data:{courses}});

  } catch (err) {
    res.status(500).json({
      status: 'error say',
      message: err.message
    });
  }
};

// GET BY ID
const getCourse = async (req, res,next) => {
  try {
    const id = req.params.id.trim(); // يشيل أي مسافات أو newline
    const course = await Course.findById(id);
    if (!course) {
     const error = appError.create('not found course',404,'http FAIL')
      return next(error);
      //return res.status(404).json({ msg: "course not found" });
    }
   res.status(200).json({status:httpStatusTest.SUCCESS,data:{course}});

  } catch (err) {
    res.status(400).json({ status:httpStatusTest.FAIL,data:null,message:httpStatusTest.ERROR,code:400 });
  }
};



const addCourse = asyncWrapper(async (req, res) => {

  if (!req.body.title) {
    throw new AppError(
      'title is required',
      400,
      httpStatusTest.FAIL
    );
  }

  const newCourse = await Course.create(req.body);

  res.status(201).json({
    status: httpStatusTest.SUCCESS,
    data: { course: newCourse }
  });

  
});

// UPDATE
const updateCourse = async (req, res) => {
  const id = req.params.id.trim();

  try {
    const updatedCourse = await Course.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

     if (!updatedCourse) {
      const error = appError.create('course not found', 404, httpStatusTest.FAIL);
      return next(error);
    }

     res.json({
      status: httpStatusTest.SUCCESS,
      data: { course: updatedCourse }
    });
  } catch (err) {
    res.status(400).json({ msg: "invalid object id" });
  }
};

// DELETE
const deleteCourse = async (req, res) => {
  const id = req.params.id.trim();
  await Course.findByIdAndDelete(req.params.id);
  res.json({ success: true });
};

module.exports = {
  getAllcourse,
  getCourse,
  addCourse,
  updateCourse,
  deleteCourse
};
//course.controller.js
