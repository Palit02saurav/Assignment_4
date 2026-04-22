import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Header from "../components/header";
import "../App.css";

function Imported() 
{
  const [courses, setCourses] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const coursesPerPage = 8;
  const navigate = useNavigate();


  useEffect(() => {
    fetchImportedCourses();
  }, []);


  const fetchImportedCourses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/imported-courses");
      setCourses(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const indexOfLast = currentPage * coursesPerPage;
  const indexOfFirst = indexOfLast - coursesPerPage;
  const currentCourses = courses.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(courses.length / coursesPerPage);

  return (
    <div className="home-container">
      <Header />
      <div className="course-header">
        <h2 className="dashboard-title">Imported Courses</h2>
      </div>


      <div className="main-layout">
        <div className="sidebar">
          <ul>
            <li onClick={() => navigate("/home")}>Dashboard</li>
            <li onClick={() => navigate("/courses")}>Courses</li>
            <li onClick={() => navigate("/imported-data")}>Imported Courses</li>
          </ul>
        </div>


        <div className="content">
          {currentCourses.length === 0 ? (
            <p>No imported data found</p>
          ) : (
            <>
              <div className="course-grid">
                {currentCourses.map((c, i) => (
                  <div key={i} className="course-card">
                    <h3>{c.name}</h3>
                    <p><b>Code:</b> {c.code}</p>
                    <p><b>Type:</b> {c.type}</p>
                    <p><b>Teacher:</b> {c.teacher}</p>
                    <p><b>Duration:</b> {c.duration}</p>
                    <p><b>Payment:</b> {c.payment}</p>
                    <p><b>Rating:</b> {c.rating || 0} / 5</p>
                    <div className="stars">
                      {[1,2,3,4,5].map((star) => (
                        <span
                          key={star}
                          className={star <= (c.rating || 0) ? "star active" : "star"}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>


              {totalPages > 1 && (
                <div className="pagination">
                  {[...Array(totalPages)].map((_, i) => (
                    <button
                      key={i}
                      className={currentPage === i + 1 ? "active-page" : ""}
                      onClick={() => setCurrentPage(i + 1)}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Imported;