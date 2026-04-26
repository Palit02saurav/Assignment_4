const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const {
  addCourse,
  getCourses,
  updateCourse,
  deleteCourse,
  importCourses
} = require("../controllers/courseController");

const authMiddleware = require("../middlewares/authMiddleware");
const courseModel = require("../models/courseModel");


const uploadPath = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath);
}


const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});
const upload = multer({ storage });

router.post("/add-course", authMiddleware, addCourse);
router.put("/update-course/:id", authMiddleware, updateCourse);
router.delete("/delete-course/:id", authMiddleware, deleteCourse);
router.get("/courses", getCourses);

router.post("/import-courses", upload.single("file"), importCourses);

router.get("/course/:id", (req, res) => {
  const id = req.params.id;

  courseModel.getCourseById(id, (err, result) => {
    if (err || result.length === 0) {
      return res.status(500).json({
        message: "Course not found"
      });
    }

    res.json(result[0]);
  });
});

module.exports = router;