const express = require('express');
const router = express.Router();

// Import the Course model
const Course = require('../models/Course');

// NOTE: this router is mounted at /courses in server.js,
// so '/' here means /courses and '/:id' means /courses/:id

// CREATE -> POST /courses
router.post('/', async (req, res) => {
  try {
    const newCourse = await Course.create(req.body);
    res.status(201).json(newCourse);
  } catch (error) {
    res.status(400).json({ message: 'Could not create course', error: error.message });
  }
});

// READ ALL -> GET /courses
router.get('/', async (req, res) => {
  try {
    const allCourses = await Course.find();
    res.json(allCourses);
  } catch (error) {
    res.status(500).json({ message: 'Could not get courses', error: error.message });
  }
});

// READ ONE -> GET /courses/:id
router.get('/:id', async (req, res) => {
  try {
    const course = await Course.findOne({ _id: req.params.id });

    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    res.json(course);
  } catch (error) {
    res.status(400).json({ message: 'Invalid course id', error: error.message });
  }
});

// UPDATE -> PUT /courses/:id
router.put('/:id', async (req, res) => {
  try {
    const courseId = req.params.id;
    const updateData = req.body;

    const result = await Course.updateOne({ _id: courseId }, { $set: updateData });

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: 'Course not found' });
    }

    res.json({ message: 'Course updated successfully', result });
  } catch (error) {
    res.status(400).json({ message: 'Could not update course', error: error.message });
  }
});

// DELETE -> DELETE /courses/:id
router.delete('/:id', async (req, res) => {
  try {
    const courseId = req.params.id;

    const result = await Course.deleteOne({ _id: courseId });

    // deleteOne returns deletedCount (0 means nothing was found to delete)
    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'Course not found' });
    }

    res.json({ message: 'Course deleted successfully', result });
  } catch (error) {
    res.status(400).json({ message: 'Could not delete course', error: error.message });
  }
});

// Export the router to be used in server.js
module.exports = router;
