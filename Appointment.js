import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

function Appointment() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [toastType, setToastType] = useState("success");
  const toastTimerRef = useRef(null);
  const navigate = useNavigate();

  // Input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Show toast & auto-hide
  const showToastMessage = (message, type = "success") => {
    setStatus(message);
    setToastType(type);
    setShowToast(true);
    toastTimerRef.current = setTimeout(() => setShowToast(false), 3000);
  };

  // Form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        showToastMessage("✅ Appointment Booked Successfully!", "success");
        setFormData({ name: "", email: "", phone: "", date: "", message: "" });

        // Redirect to admin page after 1.5s
        setTimeout(() => navigate("/admin"), 1500);
      } else {
        const errText = await res.text();
        showToastMessage("❌ Error: " + errText, "error");
      }
    } catch (err) {
      showToastMessage("❌ Server Error: " + err.message, "error");
    }
  };

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  return (
    <div className="appointment-page">
      {/* Toast notification */}
      {showToast && <div className={`toast ${toastType}`}>{status}</div>}

      <div className="appointment-overlay">
        <form className="appointment-form" onSubmit={handleSubmit}>
          <h2>Book an Appointment</h2>
          <input type="text" name="name" placeholder="Full Name" value={formData.name} onChange={handleChange} required />
          <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} required />
          <input type="text" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
          <input type="date" name="date" value={formData.date} onChange={handleChange} required />
          <textarea name="message" placeholder="Message (Optional)" value={formData.message} onChange={handleChange}></textarea>
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
}

export default Appointment;
