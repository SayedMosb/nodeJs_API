const Course = require('../models/Course.model');


const { validationResult } = require('express-validator');

// GET ALL
const getAllcourse = async(req, res) => {
    const courses =await Course.find();
  res.json(courses);
};

// GET BY ID
const getCourse = async(req, res) => {
 try{
    const course =await Course.findById(req.params.course_Id);
    if(!course){
        return res.status(404).json({msg:"course not found"});
    }
    return res.json(course);
 }catch(err){
    return res.status(400).json({msg:"invaled object ID"});
 }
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
