import React, { useEffect } from "react";
import Header from "../components/header";
import '../App.css'
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Home() {
  const navigate = useNavigate();


  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }
    axios.get("http://localhost:5000/profile", {
      headers: {
        Authorization: token
      }
    })
    .then(res => {
      console.log(res.data);
    })
    .catch(err => {
      console.log(err);

      localStorage.removeItem("token");
      navigate("/");
    });
  }, []);


  return (
    <div className="home-container">
      <Header />
      <h2 className="dashboard-title">Welcome to Home</h2>
      <div className="main-layout">
        <div className="sidebar">
          <ul>
            <li onClick={() => navigate("/home")}>Dashboard</li>
            <li onClick={() => navigate("/courses")}>Courses</li>
            <li onClick={() => navigate("/imported-data")}>Imported Courses</li>
          </ul>
        </div>


        <div className="content">
          <div className="dashboard-cards">
            <div className="card">
              <h3>Total Courses</h3>
              <p>10</p>
            </div>


            <div className="card">
              <h3>Total Students</h3>
              <p>120</p>
            </div>


            <div className="card">
              <h3>Active Users</h3>
              <p>45</p>
            </div>
          </div>


          <div className="dashboard-image">
            <img 
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644" 
              alt="dashboard"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;