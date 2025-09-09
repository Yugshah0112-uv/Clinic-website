import React, { useState, useEffect, useRef } from "react";
import "./App.css";

function AdminAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({});
  const [status, setStatus] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [toastType, setToastType] = useState("success");
  const toastTimerRef = useRef(null);

  // Fetch appointments from backend
  const fetchAppointments = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/appointments");
      const data = await res.json();
      setAppointments(data);
    } catch (err) {
      showToastMessage("❌ Error fetching data: " + err.message, "error");
    }
  };

  useEffect(() => {
    fetchAppointments();
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  // Show toast
  const showToastMessage = (message, type = "success") => {
    setStatus(message);
    setToastType(type);
    setShowToast(true);
    toastTimerRef.current = setTimeout(() => setShowToast(false), 3000);
  };

  // Handle delete
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this appointment?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/appointments/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        showToastMessage("✅ Deleted successfully", "success");
        setAppointments(appointments.filter((a) => a._id !== id));
      } else {
        const text = await res.text();
        showToastMessage("❌ Error: " + text, "error");
      }
    } catch (err) {
      showToastMessage("❌ Server Error: " + err.message, "error");
    }
  };

  // Handle edit button click
  const handleEdit = (appointment) => {
    setEditId(appointment._id);
    setEditData({ ...appointment });
  };

  // Handle input change for edit
  const handleEditChange = (e) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  // Handle save update
  const handleUpdate = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/appointments/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editData),
      });
      if (res.ok) {
        const updated = await res.json();
        setAppointments(appointments.map((a) => (a._id === id ? updated : a)));
        setEditId(null);
        showToastMessage("✅ Updated successfully", "success");
      } else {
        const text = await res.text();
        showToastMessage("❌ Error: " + text, "error");
      }
    } catch (err) {
      showToastMessage("❌ Server Error: " + err.message, "error");
    }
  };

  // Cancel edit
  const handleCancel = () => setEditId(null);

  return (
    <div className="admin-page">
  <h2>All Appointments</h2>

  {/* --- Header Image --- */}
  <div className="admin-header">
    <img src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" alt="Doctor" />
  </div>



      {showToast && <div className={`toast ${toastType}`}>{status}</div>}

      <table className="admin-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Date</th>
            <th>Message</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((a) => (
            <tr key={a._id}>
              {editId === a._id ? (
                <>
                  <td><input name="name" value={editData.name} onChange={handleEditChange} /></td>
                  <td><input name="email" value={editData.email} onChange={handleEditChange} /></td>
                  <td><input name="phone" value={editData.phone} onChange={handleEditChange} /></td>
                  <td><input type="date" name="date" value={editData.date} onChange={handleEditChange} /></td>
                  <td><input name="message" value={editData.message} onChange={handleEditChange} /></td>
                  <td>
                    <button onClick={() => handleUpdate(a._id)}>✅ Save</button>
                    <button onClick={handleCancel}>❌ Cancel</button>
                  </td>
                </>
              ) : (
                <>
                  <td>{a.name}</td>
                  <td>{a.email}</td>
                  <td>{a.phone}</td>
                  <td>{a.date}</td>
                  <td>{a.message}</td>
                  <td>
                    <button onClick={() => handleEdit(a)}>✏️ Edit</button>
                    <button onClick={() => handleDelete(a._id)}>🗑️ Delete</button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminAppointments;



