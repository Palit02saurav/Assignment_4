import { useState } from "react";
import "../../App.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";


const Login = () => {

  const navigate = useNavigate();
  const [isActive, setIsActive] = useState(false);
  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });


  const handleSignupChange = (e) => {
    setSignupData({ ...signupData, [e.target.name]: e.target.value });
  };


  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };


  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/signup", signupData);
      alert(res.data.message);
      setIsActive(false);
    } 
    catch (err) 
    {
      console.log(err);
      alert("Signup failed Bakend issue");
    }
  };


  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/login", loginData);
      const token = res.data.token;
      if (token) {
        localStorage.setItem("token", token);
        navigate("/home");
      } else {
        alert("Invalid data");
      }
    } 
    catch (err) {
      console.log(err);
      alert("Login error");
    }
  };


  return (
    <div className={`container ${isActive ? "right-panel-active" : ""}`}>
      <div className="form-container sign-up-container">
        <form onSubmit={handleSignup}>
          <h1>Create Account</h1>
          <input type="text" name="name" placeholder="Name" onChange={handleSignupChange} required />
          <input type="email" name="email" placeholder="Email" onChange={handleSignupChange} required />
          <input type="password" name="password" placeholder="Password" onChange={handleSignupChange} required />
          <button type="submit">Sign Up</button>
        </form>
      </div>


      <div className="form-container sign-in-container">
        <form onSubmit={handleLogin}>
          <h1>Sign in</h1>
          <input type="email" name="email" placeholder="Email" onChange={handleLoginChange} required />
          <input type="password" name="password" placeholder="Password" onChange={handleLoginChange} required />
          <button type="submit">Sign In</button>
        </form>
      </div>


      <div className="overlay-container">
        <div className="overlay">


          <div className="overlay-panel overlay-left">
            <h1>Welcome Back!</h1>
            <p>Login with your account</p>
            <button className="ghost" onClick={() => setIsActive(false)}>Sign In</button>
          </div>


          <div className="overlay-panel overlay-right">
            <h1>Hello, Friend!</h1>
            <p>Register to get started</p>
            <button className="ghost" onClick={() => setIsActive(true)}>Sign Up</button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;