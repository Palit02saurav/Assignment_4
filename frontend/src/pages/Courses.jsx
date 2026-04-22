import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "../components/header";
import "../App.css";
import { useNavigate } from "react-router-dom";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function Course() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const [showFilter, setShowFilter] = useState(false);

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [rating, setRating] = useState("");
  const [payment, setPayment] = useState("");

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
      await axios.delete(`http://localhost:5000/delete-course/${id}`, {
        headers: { Authorization: token }
      });
      fetchCourses();
    } catch (err) {
      console.log(err);
    }
  };

  const hasFilter = minPrice !== "" || maxPrice !== "" || rating !== "" || payment !== "";

  const filteredCourses = courses.filter((c) => {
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
      (payment === "" || c.payment === payment)
    );
  });

  const indexOfLast = currentPage * coursesPerPage;
  const indexOfFirst = indexOfLast - coursesPerPage;
  const currentCourses = filteredCourses.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(filteredCourses.length / coursesPerPage);

  const exportToExcel = () => {
    const dataToExport = currentCourses.map((c) => ({
      "Course Name": c.name,
      "Course Code": c.code,
      "Type": c.type,
      "Teacher": c.teacher,
      "Duration": c.duration,
      "Payment": c.payment,
      "Rating": c.rating
    }));

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Courses");

    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array"
    });

    const blob = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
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
      const res = await axios.post("http://localhost:5000/import-courses", formData);
      if (res.status === 200) {
        alert("File uploaded successfully");
        navigate("/imported-data");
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
            <button onClick={() => navigate("/add-course")}>Add Course</button>
            <button onClick={() => setShowFilter(!showFilter)}>Filter</button>
            <button onClick={handleImportClick}>Import</button>
            <button onClick={exportToExcel}>Export</button>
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
                onChange={(e) => setMinPrice(e.target.value)}
              />
              <input
                type="number"
                placeholder="Max Price"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />
              <input
                type="number"
                placeholder="Rating"
                value={rating}
                onChange={(e) => setRating(e.target.value)}
              />
              <select
                value={payment}
                onChange={(e) => setPayment(e.target.value)}
              >
                <option value="">All</option>
                <option value="Free">Free</option>
                <option value="₹999">₹999</option>
                <option value="₹1999">₹1999</option>
                <option value="₹4999">₹4999</option>
                <option value="₹9999">₹9999</option>
              </select>
              <button
                onClick={() => {
                  setMinPrice("");
                  setMaxPrice("");
                  setRating("");
                  setPayment("");
                }}
              >
                Clear
              </button>
            </div>
          )}
        </div>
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
              <div className="course-grid">
                {currentCourses.map((c) => (
                  <div key={c.id} className="course-card">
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

                    <div className="card-actions">
                      <button onClick={() => navigate(`/edit-course/${c.id}`)}>Edit</button>
                      <button onClick={() => handleDelete(c.id)}>Delete</button>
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

export default Course;