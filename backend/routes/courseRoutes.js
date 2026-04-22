const express = require("express");
const router = express.Router();
const { addCourse, getCourses, updateCourse, deleteCourse } = require("../controllers/courseController");
const authMiddleware = require("../middlewares/authMiddleware");
const courseModel = require("../models/courseModel");
router.post("/add-course", authMiddleware, addCourse);
router.put("/update-course/:id", authMiddleware, updateCourse);
router.delete("/delete-course/:id", authMiddleware, deleteCourse);
router.get("/courses", getCourses);


router.get("/course/:id", (req, res) => {
  const id = req.params.id;
  courseModel.getCourseById(id, (err, result) => {
    if (err || result.length === 0) {
      return res.status(500).json({ message: "Course not found" });
    }
    res.json(result[0]);
  });
});

module.exports = router;