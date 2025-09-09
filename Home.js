import React from "react";
import { Link } from "react-router-dom";
import "./App.css";

function Home() {
  return (
    <div className="home">
      <div className="home-bg">
        <div className="home-content animate-fade">
          <h1 className="animate-slide">Welcome to Mediserve Clinic</h1>
          <p className="animate-fade">
            Your health is our top priority. Book your appointment easily with us.
          </p>
          <Link to="/appointment" className="btn-appointment animate-bounce">
            Book Appointment
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
