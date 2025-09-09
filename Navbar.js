import React, { useState } from "react";
import logo from "./assets/logo.png"; 
import { Link } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* Left side: Logo + Brand */}
      <div className="nav-left">
        <img src={logo} alt="Logo" className="logo" />
        <span className="brand-name">Mediserve</span>
      </div>

      {/* Hamburger Button */}
      <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Right side: Links */}
      <ul className={`nav-links ${isOpen ? "active" : ""}`}>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/services">Services</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/appointment" className="btn-appointment">Appointment</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
