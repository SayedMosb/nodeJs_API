const Course = require('../models/Course.model');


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
const updateCourse =async (req, res) => {
    const course_Id =req.params.course_Id;
    try{
  const updatedCourse = await Course.updateOne({_id:course_Id },{$set:{...req.body}});
    return res.status(200).json(updatedCourse);
    }catch(e){
        return res.status(400).json({error:e});
    }


};
const deleteCourse =async(req,res)=>{
   const data= await Course.deleteOne({_id:req.params.course_Id})
    
    res.status(200).json({success:true,msg:data});
}
module.exports = {
  getAllcourse,
  getCourse,
  addCourse,
  updateCourse
};
