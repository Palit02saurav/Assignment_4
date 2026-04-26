const db = require("../config/db");

const createCourseTable = () => {
  const sql = `
  CREATE TABLE IF NOT EXISTS courses (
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
    else console.log("Course table ready");
  });
};


const addCourse = (course, callback) => {
  const sql = `
  INSERT INTO courses
  (name, code, type, teacher, duration, payment, rating)
  VALUES (?, ?, ?, ?, ?, ?, ?)`;
  db.query(
    sql,
    [
      course.name,
      course.code,
      course.type,
      course.teacher,
      course.duration,
      course.payment,
      course.rating || 0
    ],
    callback
  );
};


const getCourses = (callback) => {
  const sql = "SELECT * FROM courses";
  db.query(sql, callback);
};


const getCourseById = (id, callback) => {
  const sql = "SELECT * FROM courses WHERE id = ?";
  db.query(sql, [id], callback);
};


const updateCourse = (id, data, callback) => {
  const sql = `
  UPDATE courses
  SET
    name = ?,
    code = ?,
    type = ?,
    teacher = ?,
    duration = ?,
    payment = ?,
    rating = ?
  WHERE id = ?`;
  db.query(
    sql,
    [
      data.name,
      data.code,
      data.type,
      data.teacher,
      data.duration,
      data.payment,
      data.rating || 0,
      id
    ],
    callback
  );
};


const deleteCourse = (id, callback) => {
  const sql = "DELETE FROM courses WHERE id = ?";
  db.query(sql, [id], callback);
};


const checkCourseByName = (name, callback) => {
  const sql = "SELECT * FROM courses WHERE name = ?";
  db.query(sql, [name], callback);
};  


module.exports = {
  createCourseTable,
  addCourse,
  getCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
  checkCourseByName
};