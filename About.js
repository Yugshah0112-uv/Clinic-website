import React from "react";
import "./App.css";

function About() {
  return (
    <div className="about-page">
      <h1 className="animate-fade">About Our Clinic</h1>

      {/* Doctor Card */}
      <div className="doctor-card animate-slide">
        <img
          src="https://media.istockphoto.com/id/1080237358/photo/indian-male-doctor-on-blue-background-stock-image.jpg?s=612x612&w=0&k=20&c=584Xv0Nsqtxl1wGVGjDH7aunkBDWguG3nyR3sxEh4tU="
          alt="Doctor"
          className="doctor-img"
        />
        <div className="doctor-info">
          <h2>Dr. Rajesh Sharma</h2>
          <p>MBBS, MD (General Physician)</p>
          <p>
            Dr. Rajesh Sharma has 15+ years of experience in treating patients
            with utmost care. He specializes in family medicine, general health
            checkups, and preventive healthcare.
          </p>
        </div>
      </div>

      {/* Clinic Details */}
      <div className="clinic-details animate-fade">
        <h2>Why Choose Mediserve?</h2>
        <p>
          At Mediserve Clinic, we provide top-notch healthcare services with
          modern equipment and experienced doctors. Our mission is to bring
          quality healthcare to everyone at an affordable cost.
        </p>
        <p>
          Our clinic ensures personalized care, patient satisfaction, and a
          healthy environment. We believe in preventive care along with
          treatment for better well-being of our patients.
        </p>
      </div>
    </div>
  );
}

export default About;
