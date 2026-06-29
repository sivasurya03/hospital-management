import { NavLink } from "react-router-dom";
import "../styles/Navbar.css";
import Logo from "./Logo";

function Navbar() {
  return (
    <nav className="navbar">

      {/* LOGO */}
      <Logo />

      {/* NAV LINKS */}
      <div className="nav-links">

        <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>
          Home
        </NavLink>

        <NavLink to="/about" className={({ isActive }) => isActive ? "active" : ""}>
          About
        </NavLink>

        <NavLink to="/doctors" className={({ isActive }) => isActive ? "active" : ""}>
          Doctors
        </NavLink>

        <NavLink to="/patients" className={({ isActive }) => isActive ? "active" : ""}>
          Patients
        </NavLink>

        <NavLink to="/appointments" className={({ isActive }) => isActive ? "active" : ""}>
          Appointments
        </NavLink>

        <NavLink to="/services" className={({ isActive }) => isActive ? "active" : ""}>
          Services
        </NavLink>

        <NavLink to="/contact" className={({ isActive }) => isActive ? "active" : ""}>
          Contact
        </NavLink>

        <NavLink to="/profile" className={({ isActive }) => isActive ? "active" : ""}>
          Profile
        </NavLink>

      </div>
    </nav>
  );
}

export default Navbar;