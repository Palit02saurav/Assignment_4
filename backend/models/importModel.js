const db = require("../config/db");

const createImportTable = () => {
  const sql = `
  CREATE TABLE IF NOT EXISTS imported_courses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    code VARCHAR(50),
    type VARCHAR(100),
    teacher VARCHAR(100),
    duration VARCHAR(50),
    payment VARCHAR(50),
    rating INT DEFAULT 0
  )`;
  db.query(sql, (err) => {
    if (err) console.log(err);
    else console.log("Imported table ready");
  });
};


const insertImportedCourse = (course, callback) => {
  const sql = `
    INSERT INTO imported_courses 
    (name, code, type, teacher, duration, payment, rating)
    VALUES (?, ?, ?, ?, ?, ?, ?)`;

  db.query(sql, [
    course.name,
    course.code,
    course.type,
    course.teacher,
    course.duration,
    course.payment,
    course.rating || 0
  ], callback);
};


const getImportedCourses = (callback) => {
  db.query("SELECT * FROM imported_courses", callback);
};


module.exports = {createImportTable,insertImportedCourse,getImportedCourses};