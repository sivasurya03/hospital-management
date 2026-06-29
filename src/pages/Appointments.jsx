import { useState, useRef, useEffect, useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import "../styles/Appointments.css";

function Appointments() {
  const patientRef = useRef();
  const { darkMode } = useContext(ThemeContext);

  const [appointments, setAppointments] = useState(() => {
    const saved = localStorage.getItem("appointments");
    return saved ? JSON.parse(saved) : [];
  });

  const [formData, setFormData] = useState({
    patient: "",
    doctor: "",
    date: "",
    department: "",
  });

  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [deleteMsg, setDeleteMsg] = useState("");

  useEffect(() => {
    localStorage.setItem("appointments", JSON.stringify(appointments));
  }, [appointments]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ================= BOOK =================
  const bookAppointment = (e) => {
    e.preventDefault();

    if (
      !formData.patient.trim() ||
      !formData.doctor.trim() ||
      !formData.date ||
      !formData.department.trim()
    ) {
      setError("Please fill all fields.");
      patientRef.current.focus();
      return;
    }

    setAppointments((prev) => [
      ...prev,
      {
        id: Date.now(),
        ...formData,
      },
    ]);

    setSuccess("✅ Appointment booked successfully!");

    setTimeout(() => setSuccess(""), 2500);

    setFormData({
      patient: "",
      doctor: "",
      date: "",
      department: "",
    });

    setError("");
    patientRef.current.focus();
  };

  // ================= DELETE =================
  const deleteAppointment = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmDelete) return;

    setAppointments((prev) =>
      prev.filter((item) => item.id !== id)
    );

    setDeleteMsg("🗑️ Appointment cancelled successfully!");

    setTimeout(() => {
      setDeleteMsg("");
    }, 2000);
  };

  const filteredAppointments = appointments.filter((item) =>
    item.patient.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      className={`appointment-page ${
        darkMode ? "dark-page" : "light-page"
      }`}
    >
      <h1>Appointment Booking</h1>

      {/* SUCCESS */}
      {success && (
        <p className="success-message">{success}</p>
      )}

      {/* DELETE TOAST (CENTER TOP) */}
      {deleteMsg && (
        <div className="delete-toast">{deleteMsg}</div>
      )}

      {/* FORM */}
      <form
        className="appointment-form"
        onSubmit={bookAppointment}
      >
        <input
          ref={patientRef}
          type="text"
          name="patient"
          placeholder="Patient Name"
          value={formData.patient}
          onChange={handleChange}
        />

        <input
          type="text"
          name="doctor"
          placeholder="Doctor Name"
          value={formData.doctor}
          onChange={handleChange}
        />

        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
        />

        <input
          type="text"
          name="department"
          placeholder="Department"
          value={formData.department}
          onChange={handleChange}
        />

        <button type="submit">Book Appointment</button>
      </form>

      {/* ERROR */}
      {error && <p className="error">{error}</p>}

      {/* COUNT */}
      <h2>Total Appointments : {appointments.length}</h2>

      {/* SEARCH */}
      <input
        className="search-box"
        type="text"
        placeholder="Search Patient..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* LIST */}
      <div className="appointment-list">
        {filteredAppointments.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📅</div>
            <h3>No Appointments Found</h3>
            <p>Book your first appointment.</p>
          </div>
        ) : (
          filteredAppointments.map((item) => (
            <div
              className="appointment-card"
              key={item.id}
            >
              <h3>👤 {item.patient}</h3>

              <div className="appointment-details">
                <div>
                  <strong>Doctor:</strong> {item.doctor}
                </div>

                <div>
                  <strong>Date:</strong> {item.date}
                </div>

                <div>
                  <strong>Department:</strong>{" "}
                  {item.department}
                </div>
              </div>

              <button
                className="delete-btn"
                onClick={() =>
                  deleteAppointment(item.id)
                }
              >
                Cancel Appointment
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Appointments;