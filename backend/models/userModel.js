const db = require("../config/db");

const model1 = () => {
  const createTable = `
    CREATE TABLE IF NOT EXISTS signedup (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(100) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL
    )
  `;

  db.query(createTable, (err) => {
    if (err) console.log("Table creation error:", err);
    else console.log("Signup table ready");
  });
};

const createUser = (name, email, password, callback) => {
  const sql = "INSERT INTO signedup (name, email, password) VALUES (?, ?, ?)";
  db.query(sql, [name, email, password], callback);
};

const loginUser = (email, callback) => {
  const sql = "SELECT * FROM signedup WHERE email=?";
  db.query(sql, [email], callback);
};

module.exports = {
  model1,
  createUser,
  loginUser
};