const courseModel = require("../models/courseModel");

const addCourse = (req, res) => {
  const course = req.body;
  courseModel.addCourse(course, (err) => {
    if (err) {
      console.log(err);
      return res.status(500).json({ message: "Error adding course" });
    }
    res.json({ message: "Course added successfully" });
  });
};


const getCourses = (req, res) => {
  courseModel.getCourses((err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error fetching courses" });
    }
    res.json(result);
  });
};


const updateCourse = (req, res) => {
  const id = req.params.id;
  const data = req.body;

  courseModel.getCourseById(id, (err, result) => {
    if (err || result.length === 0) {
      return res.status(500).json({ message: "Course not found" });
    }
    const existing = result[0];
    const updatedData = {
      name: data.name || existing.name,
      code: data.code || existing.code,
      type: data.type || existing.type,
      teacher: data.teacher || existing.teacher,
      duration: data.duration || existing.duration,
      payment: data.payment || existing.payment,
      rating: data.rating ?? existing.rating
    };

    courseModel.updateCourse(id, updatedData, (err) => {
      if (err) {
        console.log(err);
        return res.status(500).json({ message: "Error updating course" });
      }
      res.json({ message: "Course updated successfully" });
    });
  });
};

const deleteCourse = (req, res) => {
  const id = req.params.id;

  courseModel.deleteCourse(id, (err) => {
    if (err) {
      return res.status(500).json({ message: "Error deleting course" });
    }
    res.json({ message: "Course deleted successfully" });
  });
};

module.exports = {
  addCourse,
  getCourses,
  updateCourse,
  deleteCourse
};