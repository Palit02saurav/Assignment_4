const XLSX = require("xlsx");
const courseModel = require("../models/courseModel");


const addCourse = (req, res) => {
  const course = req.body;
  courseModel.addCourse(course, (err) => {
    if (err) {
      console.log(err);
      return res.status(500).json({
        message: "Error adding course"
      });
    }
    res.json({
      message: "Course added successfully"
    });
  });
};


const getCourses = (req, res) => {
  courseModel.getCourses((err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Error fetching courses"
      });
    }
    res.json(result);
  });
};


const updateCourse = (req, res) => {
  const id = req.params.id;
  const data = req.body;
  courseModel.getCourseById(id, (err, result) => {
    if (err || result.length === 0) {
      return res.status(500).json({
        message: "Course not found"
      });
    }

    const existing = result[0];

    const updatedData = {
      name: data.name || existing.name,
      code: data.code || existing.code,
      type: data.type || existing.type,
      teacher: data.teacher || existing.teacher,
      duration: data.duration || existing.duration,
      payment: data.payment || existing.payment,
      rating: data.rating || existing.rating
    };

    courseModel.updateCourse(id, updatedData, (err) => {
      if (err) {
        console.log(err);
        return res.status(500).json({
          message: "Error updating course"
        });
      }
      res.json({
        message: "Course updated successfully"
      });
    });
  });
};



const deleteCourse = (req, res) => {
  const id = req.params.id;
  courseModel.deleteCourse(id, (err) => {
    if (err) {
      return res.status(500).json({
        message: "Error deleting course"
      });
    }
    res.json({
      message: "Course deleted successfully"
    });
  });
};


const importCourses = (req, res) => {
  try {
    const file = req.file;
    if (!file) {
      return res.status(400).json({
        message: "No file uploaded"
      });
    }
    const workbook = XLSX.readFile(file.path);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = XLSX.utils.sheet_to_json(sheet);
    let inserted = 0;
    let duplicates = 0;
    let skipped = 0;
    let pending = data.length;
    if (pending === 0) {
      return res.json({
        inserted: 0,
        duplicates: 0,
        skipped: 0
      });
    }

    data.forEach((c) => {
      let paymentValue = c.payment || c.Payment || 0;
      if (
        typeof paymentValue === "string" &&
        paymentValue.trim().toLowerCase() === "free"
      ) {
        paymentValue = 0;
      }

      if (Number(paymentValue) <= 0) {
        skipped++;  
        pending--;

        if (pending === 0) {
          return res.json({
            inserted,
            duplicates,
            skipped
          });
        }
        return;
      }


      const course = {
        name: c.name || c.Name,
        code: c.code || c.Code,
        type: c.type || c.Type,
        teacher: c.teacher || c.Teacher,
        duration: c.duration || c.Duration,
        payment: paymentValue,
        rating: c.rating || c.Rating || 0
      };

      courseModel.checkCourseByName(course.name, (err, result) => {
        if (err) {
          console.log(err);
          pending--;

          if (pending === 0) {
            res.json({
              inserted,
              duplicates,
              skipped
            });
          }

          return;
        }

        if (result.length > 0) {
          duplicates++;
          pending--;

          if (pending === 0) {
            res.json({
              inserted,
              duplicates,
              skipped
            });
          }
        } 
        else {
          courseModel.addCourse(course, (err) => {
            if (!err) {
              inserted++;
            }

            pending--;

            if (pending === 0) {
              res.json({
                inserted,
                duplicates,
                skipped
              });
            }
          });
        }
      });
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Import failed"
    });
  }
};

module.exports = {
  addCourse,
  getCourses,
  updateCourse,
  deleteCourse,
  importCourses
};