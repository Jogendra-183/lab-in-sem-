import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <h2 className="logo">MyApp</h2>
        <div className="nav-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/studentform" className="nav-link">Student Form</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
