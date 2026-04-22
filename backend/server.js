const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const userRoutes = require("./routes/userRoutes");
const userModel = require("./models/userModel");
const importRoutes = require("./routes/importRoute");
const importModel = require("./models/importModel");
const courseRoutes = require("./routes/courseRoutes");
const courseModel = require("./models/courseModel");

userModel.model1();
courseModel.createCourseTable();
importModel.createImportTable();

app.use("/", userRoutes);
app.use("/", courseRoutes);
app.use("/", importRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});