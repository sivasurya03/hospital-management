import { useContext, useReducer } from "react";
import { ThemeContext } from "../context/ThemeContext";
import "../styles/Profile.css";

const reducer = (state, action) => {
  switch (action.type) {
    case "increment":
      return { patients: state.patients + 1 };

    case "decrement":
      return {
        patients:
          state.patients > 0
            ? state.patients - 1
            : 0,
      };

    case "reset":
      return { patients: 5200 };

    default:
      return state;
  }
};

function Profile() {
  const { darkMode, toggleTheme } =
    useContext(ThemeContext);

  const [state, dispatch] = useReducer(reducer, {
    patients: 5200,
  });

  return (
    <div
      className={`dashboard ${
        darkMode ? "dark" : ""
      }`}
    >
      <h1>Hospital Admin Dashboard</h1>

      <div className="dashboard-grid">

        <div className="dashboard-card">
          <h2>👨‍⚕️ Doctors</h2>
          <h3>150</h3>
        </div>

        <div className="dashboard-card">
          <h2>🏥 Patients</h2>
          <h3>{state.patients}</h3>
        </div>

        <div className="dashboard-card">
          <h2>📅 Appointments</h2>
          <h3>87</h3>
        </div>

        <div className="dashboard-card">
          <h2>🩺 Departments</h2>
          <h3>25</h3>
        </div>

      </div>

      <div className="admin-panel">

        <div className="theme-box">

          <h2>Theme Settings</h2>

          <button onClick={toggleTheme}>
            {darkMode
              ? "☀ Light Mode"
              : "🌙 Dark Mode"}
          </button>

        </div>

        <div className="counter-box">

          <h2>useReducer Demo</h2>

          <h1>{state.patients}</h1>

          <div className="counter-buttons">

            <button
              onClick={() =>
                dispatch({
                  type: "increment",
                })
              }
            >
              +
            </button>

            <button
              onClick={() =>
                dispatch({
                  type: "decrement",
                })
              }
            >
              -
            </button>

            <button
              onClick={() =>
                dispatch({
                  type: "reset",
                })
              }
            >
              Reset
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Profile;