const mongoose = require("mongoose");

// Schema = a template that describes what every course document must look like
const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  instructor: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  category: {
    type: String, // e.g. Web Development, Design, Marketing
    required: true
  },
  enrolledStudents: {
    type: Number,
    default: 0 // number of enrolled students starts at 0
  }
});

// Export the Model (NOT the schema)
// The model "Courses" represents the "courses" collection in MongoDB
module.exports = mongoose.model("Courses", courseSchema);
