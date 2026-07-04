const express = require('express');
const mongoose = require('mongoose');
const courseRoutes = require('./routes/course.routes');

const app = express();
app.use(express.json());

mongoose
  .connect('mongodb://127.0.0.1:27017/code-zone')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

app.use('/api/courses', courseRoutes);

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
