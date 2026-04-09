import React from "react";
import { Link } from "react-router-dom";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container">
        <div className="footer__brand">
          <div className="footer__logo">VIT</div>
          <p>Vellore Institute of Technology</p>
          <small>Transforming Lives Through Excellence in Education</small>
          <div className="footer__social">
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">F</a>
            <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">I</a>
            <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer">T</a>
            <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">L</a>
            <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer">Y</a>
          </div>
        </div>

        <div className="footer__col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About VIT</Link></li>
            <li><Link to="/academics">Academics</Link></li>
            <li><Link to="/campus">Campus Life</Link></li>
            <li><Link to="/admissions">Admissions</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Programs</h4>
          <ul>
            <li><Link to="/academics">B.Tech</Link></li>
            <li><Link to="/academics">M.Tech</Link></li>
            <li><Link to="/academics">MBA</Link></li>
            <li><Link to="/academics">MCA</Link></li>
            <li><Link to="/academics">M.Sc</Link></li>
            <li><Link to="/academics">Ph.D.</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Contact</h4>
          <address>
            <p>Vellore Institute of Technology</p>
            <p>Vellore, Tamil Nadu – 632014</p>
            <p>India</p>
            <br />
            <p>+91-416-220-2020</p>
            <p>admissions@vit.ac.in</p>
            <p><a href="https://vit.ac.in" target="_blank" rel="noopener noreferrer">vit.ac.in</a></p>
          </address>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© 2025 Vellore Institute of Technology, Vellore. All rights reserved.</p>
        <p>NAAC A++ | NIRF #21 | Institution of Eminence</p>
      </div>
    </footer>
  );
}

export default Footer;
