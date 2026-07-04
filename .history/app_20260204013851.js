const express = require('express');
const mongoose = require('mongoose');
const courseRoutes = require('./course.routes'); 

const app = express();
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

app.use('/api/courses', courseRoutes);
const PORT =process.env.PORT;
app.listen(PORT, () => {
  console.log('Server running on port 2001');
});
