const express = require('express');
const mongoose = require('mongoose');
const courseRoutes = require('./routes/course.routes');

const app = express();
app.use(express.json());

mongoose
  .connect('mongodb+srv://sayed_moo:sayed2004@code-zone.bg59ozq.mongodb.net/code-zone')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

app.use('/api/courses', courseRoutes);

app.listen(4000, () => {
  console.log('Server running on port 4000');
});

