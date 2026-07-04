const Course = require('../models/Course');

const getCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id); // params.id مش params.courseId
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    res.json(course); // ده اللي يطبع الداتا
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getCourse };
