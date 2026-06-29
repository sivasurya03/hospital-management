import { useSearchParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import DoctorCard from "../components/DoctorCard";
import "../styles/Doctors.css";

function Doctors() {

  const [searchParams, setSearchParams] = useSearchParams();

  const { data, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  const search = searchParams.get("search") || "";

  const filteredDoctors = data.filter((doctor) =>
    doctor.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return <h2 className="page">Loading...</h2>;
  }

  if (error) {
    return <h2 className="page">{error}</h2>;
  }

  return (
    <div className="page">

      <h1>Our Doctors</h1>

      <br />

      <input
        className="search-box"
        type="text"
        placeholder="Search Doctor"
        value={search}
        onChange={(e) =>
          setSearchParams({
            search: e.target.value,
          })
        }
        style={{
          padding: "12px",
          width: "300px",
          borderRadius: "8px",
          marginBottom: "30px",
        }}
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
          gap: "25px",
        }}
      >
        {filteredDoctors.map((doctor) => (
          <DoctorCard
            key={doctor.id}
            doctor={doctor}
          />
        ))}
      </div>

    </div>
  );
}

export default Doctors;