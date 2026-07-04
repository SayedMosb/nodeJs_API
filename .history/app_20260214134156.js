require('dotenv').config(); // << لازم أول سطر

const express = require('express');
const mongoose = require('mongoose');
const courseRoutes = require('./course.routes'); 
const httpStatusTest =require('./httpStatusTest');
const { message } = require('./appError');
const userRouter =require('./users.route');
const app = express();
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

app.use('/api/courses', courseRoutes);

app.use('/api/users',userRouter);
// app.all('*',(req,res,next)=>{
//   return res.status(404).json({status:httpStatusTest.ERROR,message:'this resourses is not found'})
  
// })

app.use((error,request,response,next)=>{
  response.status(error.statusCode || 500).json({status:error.statusText || httpStatusTest.ERROR,message:error.message,code:error.statusCode});
})

const PORT = process.env.PORT || 2001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
//app.js