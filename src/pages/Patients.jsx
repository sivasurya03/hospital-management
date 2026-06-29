import { useState, useRef, useEffect } from "react";
import "../styles/Patients.css";

function Patients() {
  const nameRef = useRef();

  const [patients, setPatients] = useState(() => {
    const saved = localStorage.getItem("patients");
    return saved ? JSON.parse(saved) : [];
  });

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    disease: "",
    city: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [deleteMsg, setDeleteMsg] = useState("");

  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("patients", JSON.stringify(patients));
  }, [patients]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ================= ADD / UPDATE =================
  const addPatient = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.age.trim() ||
      !formData.disease.trim() ||
      !formData.city.trim()
    ) {
      setError("Please fill all fields.");
      setSuccess("");
      nameRef.current.focus();
      return;
    }

    if (editId !== null) {
      setPatients((prev) =>
        prev.map((p) =>
          p.id === editId ? { ...p, ...formData } : p
        )
      );

      setSuccess("✅ Patient updated successfully!");
      setEditId(null);
    } else {
      setPatients((prev) => [
        ...prev,
        { id: Date.now(), ...formData },
      ]);

      setSuccess("✅ Patient added successfully!");
    }

    setTimeout(() => setSuccess(""), 2500);

    setFormData({
      name: "",
      age: "",
      disease: "",
      city: "",
    });

    setError("");
    nameRef.current.focus();
  };

  // ================= DELETE =================
  const deletePatient = (id) => {
    const ok = window.confirm(
      "Are you sure you want to delete this patient?"
    );

    if (!ok) return;

    setPatients((prev) =>
      prev.filter((p) => p.id !== id)
    );

    setDeleteMsg("🗑️ Patient deleted successfully!");

    setTimeout(() => setDeleteMsg(""), 2000);
  };

  const editPatient = (patient) => {
    setFormData({
      name: patient.name,
      age: patient.age,
      disease: patient.disease,
      city: patient.city,
    });

    setEditId(patient.id);
    nameRef.current.focus();
  };

  const filteredPatients = patients.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="patients-page">

      <h1>Patient Management System</h1>

      {/* SUCCESS / ERROR */}
      {success && <p className="success-message">{success}</p>}
      {error && <p className="error">{error}</p>}

      {/* DELETE TOAST */}
      {deleteMsg && (
        <div className="delete-toast">
          {deleteMsg}
        </div>
      )}

      {/* FORM */}
      <form className="patient-form" onSubmit={addPatient}>
        <input
          ref={nameRef}
          type="text"
          name="name"
          placeholder="Patient Name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="number"
          name="age"
          placeholder="Age"
          value={formData.age}
          onChange={handleChange}
        />

        <input
          type="text"
          name="disease"
          placeholder="Disease"
          value={formData.disease}
          onChange={handleChange}
        />

        <input
          type="text"
          name="city"
          placeholder="City"
          value={formData.city}
          onChange={handleChange}
        />

        <button type="submit">
          {editId !== null ? "Update Patient" : "Add Patient"}
        </button>
      </form>

      {/* 🔥 FIXED ORDER (IMPORTANT) */}
      <h2>Total Patients : {patients.length}</h2>

      <input
        className="search-patient"
        type="text"
        placeholder="Search Patient..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* LIST */}
      <div className="patient-list">
        {filteredPatients.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🩺</div>
            <h3>No Patients Found</h3>
            <p>Add your first patient to get started.</p>
          </div>
        ) : (
          filteredPatients.map((p) => (
            <div className="patient-card" key={p.id}>
              <h3>{p.name}</h3>

              <p><strong>Age :</strong> {p.age}</p>
              <p><strong>Disease :</strong> {p.disease}</p>
              <p><strong>City :</strong> {p.city}</p>

              <button
                className="delete-btn"
                onClick={() => deletePatient(p.id)}
              >
                Delete
              </button>

              <button
                className="edit-btn"
                onClick={() => editPatient(p)}
              >
                Edit
              </button>
            </div>
          ))
        )}
      </div>

      <footer className="page-footer">
        <p>🏥 Hospital Management System © 2026</p>
      </footer>

    </div>
  );
}

export default Patients;