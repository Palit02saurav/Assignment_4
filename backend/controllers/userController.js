const userModel = require("../models/userModel");
const jwt = require("jsonwebtoken");

const Secret = "mysecretkey";

const signup = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    userModel.createUser(name, email, password, (err) => {
      if (err) 
        {
        if (err.code === "Duplicate Data") 
          {
          return res.json({ message: "Email already exists" });
        }
        return res.status(500).json({ message: "Error" });
      }
      res.json({ message: "User Registered" });
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};


const login = (req, res) => {
  const { email, password } = req.body;
  userModel.loginUser(email, async (err, result) => {
    if (err) 
      {
      console.log(err);
      return res.status(500).json({ message: "Server issue" });
    }
    if (result.length === 0)  
      {
      return res.json({ message: "User not found" });
    }
    const user = result[0];
    if (password !== user.password) {
      return res.json({ message: "Invalid password" });
    }
      const token = jwt.sign({ id: user.id, email: user.email },Secret,{ expiresIn: "1h" });
    res.json({
      message: "Login Success",
      token: token
    });
  });
};

module.exports = {
  signup,
  login
};