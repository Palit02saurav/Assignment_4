const XLSX = require("xlsx");
const importModel = require("../models/importModel");

const importCourses = (req, res) => {
  try {
    const file = req.file;

    const workbook = XLSX.readFile(file.path);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = XLSX.utils.sheet_to_json(sheet);

    data.forEach((c) => {
      const course = {
        name: c.name || c.Name,
        code: c.code || c.Code,
        type: c.type || c.Type,
        teacher: c.teacher || c.Teacher,
        duration: c.duration || c.Duration,
        payment: c.payment || c.Payment,
        rating: c.rating || c.Rating || 0
      };

      importModel.insertImportedCourse(course, (err) => {
        if (err) console.log(err);
      });
    });

    res.json({ message: "File uploaded successfully" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Import failed" });
  }
};

const getImportedData = (req, res) => {
  importModel.getImportedCourses((err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error fetching data" });
    }
    res.json(result);
  });
};

module.exports = {
  importCourses,
  getImportedData
};