import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "../components/header";
import Sidebar from "../components/sidebar";
import "../App.css";
import { useNavigate } from "react-router-dom";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function Course() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilter, setShowFilter] = useState(false);
  const [orderBy, setOrderBy] = useState("");

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [rating, setRating] = useState("");
  const [payment, setPayment] = useState("");
  const [category, setCategory] = useState("");

  const coursesPerPage = 8;
  const navigate = useNavigate();

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await axios.get("http://localhost:5000/courses");
      setCourses(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:5000/delete-course/${id}`,
        {
          headers: {
            Authorization: token
          }
        }
      );

      alert("Course Deleted Successfully");
      fetchCourses();
    } catch (err) {
      console.log(err);
      alert("Error deleting course");
    }
  };

  const hasFilter =
    minPrice !== "" ||
    maxPrice !== "" ||
    rating !== "" ||
    payment !== "" ||
    category !== "";

  const filteredCourses = courses
    .filter((c) => {
      const matchesSearch = `${c.name} ${c.code} ${c.teacher}`
        .toLowerCase()
        .includes(search.toLowerCase());

      const price =
        c.payment === "Free"
          ? 0
          : Number(String(c.payment).replace(/[^\d]/g, "")) || 0;

      const courseRating = Number(c.rating) || 0;

      if (!hasFilter) return matchesSearch;

      return (
        matchesSearch &&
        (minPrice === "" || price >= Number(minPrice)) &&
        (maxPrice === "" || price <= Number(maxPrice)) &&
        (rating === "" || courseRating >= Number(rating)) &&
        (payment === "" || c.payment === payment) &&
        (category === "" ||
          c.type.toLowerCase() === category.toLowerCase())
      );
    })
    .sort((a, b) => {
      const priceA =
        a.payment === "Free"
          ? 0
          : Number(String(a.payment).replace(/[^\d]/g, "")) || 0;

      const priceB =
        b.payment === "Free"
          ? 0
          : Number(String(b.payment).replace(/[^\d]/g, "")) || 0;

      const ratingA = Number(a.rating) || 0;
      const ratingB = Number(b.rating) || 0;

      let result = 0;

      if (rating !== "") {
        result = ratingA - ratingB;

        if (result === 0) {
          result = priceA - priceB;
        }
      } else {
        result = priceA - priceB;
      }

      if (orderBy === "") return 0;

      return orderBy === "asc" ? result : -result;
    });

  const indexOfLast = currentPage * coursesPerPage;
  const indexOfFirst = indexOfLast - coursesPerPage;

  const currentCourses = filteredCourses.slice(
    indexOfFirst,
    indexOfLast
  );

  const totalPages = Math.ceil(
    filteredCourses.length / coursesPerPage
  );

  const exportToExcel = () => {
    const dataToExport = filteredCourses.map((course) => {
      return {
        "Course Name": course.name,
        "Course Code": course.code,
        Type: course.type,
        Teacher: course.teacher,
        Duration: course.duration,
        Payment: course.payment,
        Rating: course.rating
      };
    });

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Courses"
    );

    const excelFile = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array"
    });

    const blob = new Blob([excelFile], {
      type:
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });

    saveAs(blob, "Courses.xlsx");
  };

  const handleImportClick = () => {
    document.getElementById("fileInput").click();
  };

  const handleImport = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post(
        "http://localhost:5000/import-courses",
        formData
      );

      if (res.status === 200) {
        alert(
          `${res.data.inserted} courses imported successfully\n${res.data.duplicates} duplicate courses skipped\n${res.data.skipped} invalid price courses skipped`
        );

        fetchCourses();
        setCurrentPage(1);
      }
    } catch (err) {
      console.log(err);
      alert("Import failed");
    }
  };

  return (
    <div className="home-container">
      <Header />

      <div className="course-header">
        <h2 className="dashboard-title">All Courses</h2>

        <div className="right-section">
          <div className="course-actions">
            <button onClick={() => navigate("/add-course")}>
              Add Course
            </button>

            <button onClick={() => setShowFilter(!showFilter)}>
              Filter
            </button>

            <button onClick={handleImportClick}>
              Import
            </button>

            <button onClick={exportToExcel}>
              Export
            </button>

            <input
              id="fileInput"
              type="file"
              accept=".xlsx, .xls"
              onChange={handleImport}
              style={{ display: "none" }}
            />
          </div>

          {showFilter && (
            <div className="filter-inline">
              <input
                type="number"
                placeholder="Min Price"
                value={minPrice}
                onChange={(e) =>
                  setMinPrice(e.target.value)
                }
              />

              <input
                type="number"
                placeholder="Max Price"
                value={maxPrice}
                onChange={(e) =>
                  setMaxPrice(e.target.value)
                }
              />

              <input
                type="number"
                placeholder="Rating"
                value={rating}
                onChange={(e) =>
                  setRating(e.target.value)
                }
              />

              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value)
                }
              >
                <option value="">All Categories</option>
                <option value="Programming">
                  Programming
                </option>
                <option value="Web Dev">
                  Web Dev
                </option>
                <option value="AI/ML">
                  AI/ML
                </option>
                <option value="Cyber Security">
                  Cyber Security
                </option>
              </select>

              <select
                value={orderBy}
                onChange={(e) =>
                  setOrderBy(e.target.value)
                }
              >
                <option value="">Sort By</option>
                <option value="asc">Ascending</option>
                <option value="desc">Descending</option>
              </select>

              <button
                onClick={() => {
                  setMinPrice("");
                  setMaxPrice("");
                  setRating("");
                  setPayment("");
                  setCategory("");
                  setOrderBy("");
                }}
              >
                Clear
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="main-layout">
        <Sidebar />

        <div className="content">
          <input
            type="text"
            placeholder="Search course..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="search-input"
          />

          {currentCourses.length === 0 ? (
            <p>No courses found</p>
          ) : (
            <>
              <div className="course-table-container">
                <table className="course-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Course Name</th>
                      <th>Course Code</th>
                      <th>Type</th>
                      <th>Teacher</th>
                      <th>Duration</th>
                      <th>Payment</th>
                      <th>Rating</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {currentCourses.map((c) => (
                      <tr key={c.id}>
                        <td>{c.id}</td>
                        <td>{c.name}</td>
                        <td>{c.code}</td>
                        <td>{c.type}</td>
                        <td>{c.teacher}</td>
                        <td>{c.duration}</td>
                        <td>{c.payment}</td>
                        <td>{c.rating || 0}</td>

                        <td>
                          <div className="table-actions">
                            <button
                              className="edit-btn"
                              onClick={() =>
                                navigate(`/edit-course/${c.id}`)
                              }
                            >
                              Edit
                            </button>

                            <button
                              className="delete-btn"
                              onClick={() =>
                                handleDelete(c.id)
                              }
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {totalPages > 1 && (
                <div className="pagination">
                  {[...Array(totalPages)].map((_, i) => (
                    <button
                      key={i}
                      className={
                        currentPage === i + 1
                          ? "active-page"
                          : ""
                      }
                      onClick={() =>
                        setCurrentPage(i + 1)
                      }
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

export default Course;  