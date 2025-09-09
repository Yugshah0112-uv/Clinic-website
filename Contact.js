import React from "react";
import "./App.css";

function Contact() {
  return (
    <div className="contact-page">
      <h1 className="animate-fade">Contact Our Doctor</h1>

      {/* Image Left + Form Right */}
      <div className="contact-container">
        {/* Left Side: Image */}
        <div className="contact-left animate-slide-left">
          <img
            src="https://media.istockphoto.com/id/1097306026/photo/close-up-employee-call-center-man-hand-point-to-press-button-number-on-telephone-office-desk.jpg?s=612x612&w=0&k=20&c=dIEsKfCsncvIiv-2555JCaHIi3GBKthkl5dDxUscUgw="
            alt="Doctor"
          />
        </div>

        {/* Right Side: Form */}
        <div className="contact-right animate-slide-right">
          <h2>Get In Touch</h2>
          <p>
            Fill out the form below to reach our doctor for appointments,
            consultations, or inquiries.
          </p>
          <form>
            <input type="text" placeholder="Your Full Name" required />
            <input type="email" placeholder="Your Email" required />
            <input type="text" placeholder="Phone Number" required />
            <textarea placeholder="Your Message" rows="5" required></textarea>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>

      {/* Google Map */}
      <div className="map-section animate-fade">
        <iframe
          title="Clinic Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.1160985427!2d72.74109918875597!3d19.082197839239206!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b63b2d111fd9%3A0xdea5f09a4f77b9a2!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1703236987740!5m2!1sen!2sin"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
}

export default Contact;
