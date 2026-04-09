import React from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar__container">
        <Link to="/" className="navbar__brand">
          <div className="navbar__brand-logo">VIT</div>
          <div className="navbar__brand-text">
            <span>Vellore Institute</span>
            <small>of Technology</small>
          </div>
        </Link>

        <ul className="navbar__links">
          <li><Link to="/" className="navbar__link">Home</Link></li>
          <li><Link to="/about" className="navbar__link">About</Link></li>
          <li><Link to="/academics" className="navbar__link">Academics</Link></li>
          <li><Link to="/campus" className="navbar__link">Campus</Link></li>
          <li><Link to="/admissions" className="navbar__link">Admissions</Link></li>
          <li><Link to="/contact" className="navbar__link">Contact</Link></li>
          <li>
            <a
              href="https://viteee.vit.ac.in"
              target="_blank"
              rel="noopener noreferrer"
              className="navbar__apply-btn"
            >
              Apply Now
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
