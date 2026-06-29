import "../styles/About.css";

function About() {
  return (
    <div className="about-page">

      <section className="about-hero">
        <h1>About MediCare Plus Hospital</h1>
        <p>
          MediCare Plus Hospital is committed to providing world-class
          healthcare with advanced technology, experienced doctors,
          and compassionate patient care.
        </p>
      </section>

      <section className="mission-vision">

        <div className="about-card">
          <h2>🎯 Our Mission</h2>
          <p>
            To provide high-quality, affordable healthcare while
            ensuring patient safety, trust, and satisfaction.
          </p>
        </div>

        <div className="about-card">
          <h2>👁️ Our Vision</h2>
          <p>
            To become India's most trusted healthcare organization
            through innovation and excellence in medical services.
          </p>
        </div>

      </section>

      <section className="why-choose">

        <h2>Why Choose Us?</h2>

        <div className="choose-grid">

          <div className="choose-card">
            👨‍⚕️
            <h3>Experienced Doctors</h3>
            <p>Highly qualified specialists with years of experience.</p>
          </div>

          <div className="choose-card">
            🏥
            <h3>Modern Infrastructure</h3>
            <p>Advanced equipment and world-class facilities.</p>
          </div>

          <div className="choose-card">
            ❤️
            <h3>Patient Care</h3>
            <p>Friendly staff with personalized healthcare support.</p>
          </div>

          <div className="choose-card">
            🚑
            <h3>24/7 Emergency</h3>
            <p>Emergency services available throughout the day.</p>
          </div>

        </div>

      </section>

      <section className="hospital-stats">

        <h2>Our Achievements</h2>

        <div className="stats-grid">

          <div className="stat-box">
            <h3>15+</h3>
            <p>Years Experience</p>
          </div>

          <div className="stat-box">
            <h3>150+</h3>
            <p>Expert Doctors</p>
          </div>

          <div className="stat-box">
            <h3>5000+</h3>
            <p>Happy Patients</p>
          </div>

          <div className="stat-box">
            <h3>25+</h3>
            <p>Departments</p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default About;