import { NavLink, Outlet } from "react-router-dom";
import "../../styles/Services.css";

function Services() {
  return (
    <div className="services-page">

      <h1>Hospital Services</h1>

      <p className="service-text">
        We provide specialized medical services with experienced doctors
        and modern healthcare facilities.
      </p>

      <div className="service-menu">

        <NavLink to="cardiology">
          ❤️ Cardiology
        </NavLink>

        <NavLink to="neurology">
          🧠 Neurology
        </NavLink>

        <NavLink to="orthopedic">
          🦴 Orthopedic
        </NavLink>

      </div>

      <div className="service-content">
        <Outlet />
      </div>

    </div>
  );
}

export default Services;