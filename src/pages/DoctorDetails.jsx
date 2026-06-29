import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";

function DoctorDetails() {

  const { id } = useParams();

  const { data, loading, error } = useFetch(
    `https://jsonplaceholder.typicode.com/users/${id}`
  );

  if (loading) {
    return (
      <div className="page">
        <h2>Loading Doctor Details...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page">
        <h2>{error}</h2>
      </div>
    );
  }

  return (
    <div
      className="page"
      style={{
        padding: "40px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "30px",
          color: "#0f4c81",
        }}
      >
        Doctor Profile
      </h1>

      <div
        style={{
          maxWidth: "650px",
          margin: "auto",
          background: "#fff",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
          textAlign: "center",
        }}
      >
        <img
          src={`https://i.pravatar.cc/200?img=${data.id}`}
          alt={data.name}
          style={{
            width: "170px",
            height: "170px",
            borderRadius: "50%",
            marginBottom: "20px",
          }}
        />

        <h2>{data.name}</h2>

        <hr />

        <p>
          <strong>Doctor ID :</strong> {data.id}
        </p>

        <p>
          <strong>Username :</strong> {data.username}
        </p>

        <p>
          <strong>Email :</strong> {data.email}
        </p>

        <p>
          <strong>Phone :</strong> {data.phone}
        </p>

        <p>
          <strong>Website :</strong> {data.website}
        </p>

        <p>
          <strong>Hospital :</strong> {data.company?.name}
        </p>

        <p>
          <strong>Catch Phrase :</strong> {data.company?.catchPhrase}
        </p>

        <p>
          <strong>City :</strong> {data.address?.city}
        </p>

        <p>
          <strong>Street :</strong> {data.address?.street}
        </p>

        <p>
          <strong>Suite :</strong> {data.address?.suite}
        </p>

        <p>
          <strong>Zip Code :</strong> {data.address?.zipcode}
        </p>

        <button
          style={{
            marginTop: "20px",
            padding: "12px 25px",
            background: "#0f4c81",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            cursor: "pointer",
          }}
          onClick={() => window.history.back()}
        >
          ← Back to Doctors
        </button>
      </div>
    </div>
  );
}

export default DoctorDetails;