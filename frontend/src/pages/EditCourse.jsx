import React, { useState, useEffect } from "react";
import "../App.css";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import one from "../components/images/one.png";

function EditCourse() {

  const navigate = useNavigate();
  const { id } = useParams();
  const [course, setCourse] = useState({
    name: "",
    code: "",
    type: "",
    teacher: "",
    duration: "",
    payment: "",
    rating: 0
  });


  useEffect(() => {
    fetchCourse();
  }, []);


  const fetchCourse = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`http://localhost:5000/course/${id}`, {
        headers: {
          Authorization: token
        }
      });
      setCourse(res.data);
    } 
    catch (err) {
      console.log(err);
    }
  };


  const handleChange = (e) => {
    setCourse({ ...course, [e.target.name]: e.target.value });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:5000/update-course/${id}`,
        course,
        {
          headers: {
            Authorization: token
          }
        }
      );
      navigate("/courses");
    } catch (err) {
      console.log(err);
    }
  };


  return (
    <div className="addcourse-wrapper">
      <div className="addcourse-card">
        <div className="form-section">
          <button className="back-btn" onClick={() => navigate("/courses")}>← Back</button>
          <h2>Edit Course</h2>

          <label>Course Name</label>
          <select name="name" value={course.name} onChange={handleChange}>
            <option>DSA</option>
            <option>HTML</option>
            <option>CSS</option>
            <option>JavaScript</option>
            <option>React</option>
          </select>


          <label>Course Code</label>
          <select name="code" value={course.code} onChange={handleChange}>
            <option>CS101</option>
            <option>CS102</option>
            <option>CS103</option>
            <option>CS104</option>
            <option>CS105</option>
          </select>


          <label>Course Type</label>
          <select name="type" value={course.type} onChange={handleChange}>
            <option>Programming</option>
            <option>Web Dev</option>
            <option>Database</option>
            <option>AI/ML</option>
            <option>Cyber Security</option>
          </select>


          <div className="row">
            <div>
              <label>Teacher</label>
              <select name="teacher" value={course.teacher} onChange={handleChange}>
                <option>Mr. Sharma</option>
                <option>Ms. Roy</option>
                <option>Mr. Khan</option>
                <option>Ms. Das</option>
                <option>Mr. Sen</option>
              </select>
            </div>


            <div>
              <label>Duration</label>
              <select name="duration" value={course.duration} onChange={handleChange}>
                <option>1 Month</option>
                <option>3 Months</option>
                <option>6 Months</option>
                <option>9 Months</option>
                <option>12 Months</option>
              </select>
            </div>
          </div>


          <label>Payment</label>
          <select name="payment" value={course.payment} onChange={handleChange}>
            <option>Free</option>
            <option>₹999</option>
            <option>₹1999</option>
            <option>₹4999</option>
            <option>₹9999</option>
          </select>


          <label>Rating</label>
          <div>
            {[1,2,3,4,5].map((star) => (
              <span
                key={star}
                onClick={() => setCourse({ ...course, rating: star })}
                style={{fontSize: "25px",cursor: "pointer",color: star <= course.rating ? "gold" : "gray"}}>
                ★
              </span>
            ))}
          </div>


          <p>Rating: {course.rating} / 5</p>


          <button type="button" className="submit-btn" onClick={handleSubmit}>
            Update Course
          </button>
        </div>

        <div className="image-section">
          <img src={one} alt="course" />
        </div>
      </div>
    </div>
  );
}

export default EditCourse;