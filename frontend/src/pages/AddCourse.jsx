import React, { useState } from "react";
import "../App.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import one from "../components/images/one.png";

function AddCourse() {
  const navigate = useNavigate();

  const [course, setCourse] = useState({
    name: "",
    code: "",
    type: "",
    teacher: "",
    duration: "",
    payment: "",
    rating: 0
  });

  const handleChange = (e) => {
    setCourse({
      ...course,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !course.name ||
      !course.code ||
      !course.type ||
      !course.teacher ||
      !course.duration ||
      !course.payment
    ) {
      alert("Please fill all fields");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/add-course",
        course,
        {
          headers: {
            Authorization: token
          }
        }
      );

      alert("Course Added Successfully");

      navigate("/courses");
    } catch (err) {
      console.log(err.response?.data || err);
      alert("Error adding course");
    }
  };

  return (
    <div className="addcourse-wrapper">
      <div className="addcourse-card">
        <div className="form-section">
          <button
            className="back-btn"
            onClick={() => navigate("/courses")}
          >
            ← Back
          </button>

          <h2>Add New Course</h2>

          <label>Course Name</label>
          <select
            name="name"
            onChange={handleChange}
            defaultValue=""
          >
            <option value="" disabled>
              Select Course
            </option>
            <option value="DSA">DSA</option>
            <option value="HTML">HTML</option>
            <option value="CSS">CSS</option>
            <option value="JavaScript">JavaScript</option>
            <option value="React">React</option>
          </select>

          <label>Course Code</label>
          <select
            name="code"
            onChange={handleChange}
            defaultValue=""
          >
            <option value="" disabled>
              Select Code
            </option>
            <option value="CS101">CS101</option>
            <option value="CS102">CS102</option>
            <option value="CS103">CS103</option>
            <option value="CS104">CS104</option>
            <option value="CS105">CS105</option>
          </select>

          <label>Course Type</label>
          <select
            name="type"
            onChange={handleChange}
            defaultValue=""
          >
            <option value="" disabled>
              Select Type
            </option>
            <option value="Programming">Programming</option>
            <option value="Web Dev">Web Dev</option>
            <option value="Database">Database</option>
            <option value="AI/ML">AI/ML</option>
            <option value="Cyber Security">
              Cyber Security
            </option>
          </select>

          <div className="row">
            <div>
              <label>Teacher</label>
              <select
                name="teacher"
                onChange={handleChange}
                defaultValue=""
              >
                <option value="" disabled>
                  Select
                </option>
                <option value="Mr. Sharma">
                  Mr. Sharma
                </option>
                <option value="Ms. Roy">
                  Ms. Roy
                </option>
                <option value="Mr. Khan">
                  Mr. Khan
                </option>
                <option value="Ms. Das">
                  Ms. Das
                </option>
                <option value="Mr. Sen">
                  Mr. Sen
                </option>
              </select>
            </div>

            <div>
              <label>Duration</label>
              <select
                name="duration"
                onChange={handleChange}
                defaultValue=""
              >
                <option value="" disabled>
                  Select
                </option>
                <option value="1 Month">
                  1 Month
                </option>
                <option value="3 Months">
                  3 Months
                </option>
                <option value="6 Months">
                  6 Months
                </option>
                <option value="9 Months">
                  9 Months
                </option>
                <option value="12 Months">
                  12 Months
                </option>
              </select>
            </div>
          </div>

          <label>Payment</label>
          <select
            name="payment"
            onChange={handleChange}
            defaultValue=""
          >
            <option value="" disabled>
              Select Payment
            </option>
            <option value="Free">Free</option>
            <option value="₹999">₹999</option>
            <option value="₹1999">₹1999</option>
            <option value="₹4999">₹4999</option>
            <option value="₹9999">₹9999</option>
          </select>

          <label>Rating</label>

          <div>
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                onClick={() =>
                  setCourse({
                    ...course,
                    rating: star
                  })
                }
                style={{
                  fontSize: "25px",
                  cursor: "pointer",
                  color:
                    star <= course.rating
                      ? "gold"
                      : "gray"
                }}
              >
                ★
              </span>
            ))}
          </div>

          <p>Rating: {course.rating} / 5</p>

          <button
            type="button"
            className="submit-btn"
            onClick={handleSubmit}
          >
            Add Course
          </button>
        </div>

        <div className="image-section">
          <img src={one} alt="course" />
        </div>
      </div>
    </div>
  );
}

export default AddCourse;