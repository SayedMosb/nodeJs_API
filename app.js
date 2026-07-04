require('dotenv').config(); // << لازم أول سطر
 const path = require('node:path');
const express = require('express');
const mongoose = require('mongoose');
const courseRoutes = require('./course.routes'); 
const httpStatusTest =require('./httpStatusTest');
const userRouter =require('./users.route');
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

app.use('/api/courses', courseRoutes);

app.use('/api/users',userRouter);
app.use((error,request,response,next)=>{
  response.status(error.statusCode || 500).json({status:error.statusText || httpStatusTest.ERROR,message:error.message,code:error.statusCode});
})

const PORT = process.env.PORT || 2001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
//app.js


