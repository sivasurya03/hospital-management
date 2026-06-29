import { useContext, useReducer } from "react";
import "../styles/Home.css";
import { useNavigate } from "react-router-dom";

import { ThemeContext } from "../context/ThemeContext";
import { hospitalReducer, initialState } from "../reducer/hospitalReducer";

function Home() {
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const navigate = useNavigate();

  const [state, dispatch] = useReducer(hospitalReducer, initialState);

  return (
    <div
      style={{
        background: darkMode ? "#1e293b" : "#f4f8fb",
        color: darkMode ? "#ffffff" : "#000000",
        minHeight: "100vh",
      }}
    >
      {/* Top Controls */}
      <div style={{ textAlign: "center", padding: "30px 20px" }}>
        
        <button
          onClick={toggleTheme}
          style={{
            padding: "12px 25px",
            cursor: "pointer",
            marginBottom: "20px",
          }}
        >
          {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
        </button>

        <h2 style={{ marginBottom: "20px" }}>
          Total Patients : {state.totalPatients}
        </h2>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "15px",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={() => dispatch({ type: "ADD_PATIENT" })}
            style={{
              padding: "12px 24px",
              minWidth: "170px",
              cursor: "pointer",
            }}
          >
            Add Patient
          </button>

          <button
            onClick={() => dispatch({ type: "REMOVE_PATIENT" })}
            style={{
              padding: "12px 24px",
              minWidth: "170px",
              cursor: "pointer",
            }}
          >
            Remove Patient
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to MediCare Plus</h1>

          <p>
            Your Health, Our Priority. We provide trusted healthcare
            with experienced doctors and modern facilities.
          </p>

          {/* FIXED BUTTON */}
          <button
            onClick={() => navigate("/appointments")}
          >
            Book Appointment
          </button>
        </div>
      </section>

      {/* Stats */}
      <section className="stats">
        <div className="card">
          <h2>150+</h2>
          <p>Doctors</p>
        </div>

        <div className="card">
          <h2>5000+</h2>
          <p>Patients</p>
        </div>

        <div className="card">
          <h2>25+</h2>
          <p>Departments</p>
        </div>

        <div className="card">
          <h2>24/7</h2>
          <p>Emergency</p>
        </div>
      </section>

      {/* About */}
      <section className="about-home">
        <h2>Why Choose MediCare Plus?</h2>

        <p>
          We combine modern technology with compassionate healthcare.
          Our team of highly qualified doctors ensures quality treatment
          for every patient.
        </p>
      </section>

      {/* Departments */}
      <section className="departments">
        <h2>Our Departments</h2>

        <div className="department-grid">
          <div className="department-card">
            ❤️
            <h3>Cardiology</h3>
            <p>Heart care by expert specialists.</p>
          </div>

          <div className="department-card">
            🧠
            <h3>Neurology</h3>
            <p>Advanced brain and nerve treatments.</p>
          </div>

          <div className="department-card">
            🦴
            <h3>Orthopedic</h3>
            <p>Bone and joint care.</p>
          </div>

          <div className="department-card">
            👶
            <h3>Pediatrics</h3>
            <p>Healthcare for children.</p>
          </div>
        </div>
      </section>

      {/* Emergency */}
      <section className="emergency">
        <h2>Emergency Services Available 24/7</h2>
        <p>Call : +91 9876543210</p>
      </section>
    </div>
  );
}

export default Home;