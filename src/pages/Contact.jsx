import { useState } from "react";
import "../styles/Contact.css";

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if (
      formData.name.trim() === "" ||
      formData.email.trim() === "" ||
      formData.message.trim() === ""
    ) {
      alert("Please fill all fields.");
      return;
    }

    setSuccess("Your message has been sent successfully.");

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (

    <div className="contact-page">

      <h1>Contact Us</h1>

      <p className="contact-text">
        We'd love to hear from you. Feel free to contact us anytime.
      </p>

      <div className="contact-container">

        <div className="contact-info">

          <h2>Hospital Information</h2>

          <p><strong>🏥 Hospital :</strong> MediCare Plus Hospital</p>

          <p><strong>📍 Address :</strong> Chennai, Tamil Nadu, India</p>

          <p><strong>📞 Phone :</strong> +91 9876543210</p>

          <p><strong>📧 Email :</strong> info@medicareplus.com</p>

          <p><strong>🕒 Working Hours :</strong> 24 × 7</p>

          

        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <h2>Send Message</h2>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
          />

          <textarea
            rows="6"
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
          ></textarea>

          <button type="submit">
            Send Message
          </button>

          {success && (
            <p className="success">
              {success}
            </p>
          )}

        </form>

      </div>

    </div>

  );
}

export default Contact;