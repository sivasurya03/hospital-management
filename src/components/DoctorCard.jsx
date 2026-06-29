import { Link } from "react-router-dom";
import "./DoctorCard.css";

function DoctorCard({ doctor }) {
  return (
    <div className="doctor-card">
      <img
        src={`https://i.pravatar.cc/200?img=${doctor.id}`}
        alt={doctor.name}
      />

      <h3>{doctor.name}</h3>

      <p>
        <strong>Email :</strong> {doctor.email}
      </p>

      <p>
        <strong>Phone :</strong> {doctor.phone}
      </p>

      <p>
        <strong>Hospital :</strong> {doctor.company.name}
      </p>

      <p>
        <strong>City :</strong> {doctor.address.city}
      </p>

      <Link to={`/doctor/${doctor.id}`}>
        <button className="profile-btn">
          View Profile
        </button>
      </Link>
    </div>
  );
}

export default DoctorCard;