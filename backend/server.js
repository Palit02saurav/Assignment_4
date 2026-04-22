const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const userRoutes = require("./routes/userRoutes");
const userModel = require("./models/userModel");

const courseRoutes = require("./routes/courseRoutes");
const courseModel = require("./models/courseModel");

userModel.model1();
courseModel.createCourseTable();

app.use("/", userRoutes);
app.use("/", courseRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});