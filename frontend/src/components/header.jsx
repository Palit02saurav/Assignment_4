import React from "react";
import "../App.css";
import { useNavigate } from "react-router-dom";
import logo from "./images/logo.jpg";

const Header = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="header">

      <div className="header-left">
        <img src={logo} alt="logo" className="logo" />
      </div>

      <div className="header-center">
        <input type="text" placeholder="Search..." />
        <button className="search-btn">Search</button>
      </div>

      <div className="header-right">
        <button onClick={handleLogout}>Logout</button>
      </div>

    </div>
  );
};

export default Header;