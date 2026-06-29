import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Doctors from "./pages/Doctors";
import Patients from "./pages/Patients";
import Appointments from "./pages/Appointments";
import Contact from "./pages/Contact";
import Profile from "./pages/Profile";

import Services from "./pages/services/Services";
import Cardiology from "./pages/services/Cardiology";
import Neurology from "./pages/services/Neurology";
import Orthopedic from "./pages/services/Orthopedic";

import DoctorDetails from "./pages/DoctorDetails";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/doctor/:id" element={<DoctorDetails />} />
        <Route path="/patients" element={<Patients />} />

        <Route path="/appointments" element={<Appointments />} />

        <Route path="/contact" element={<Contact />} />
        <Route path="/profile" element={<Profile />} />

        <Route path="/services" element={<Services />}>
          <Route path="cardiology" element={<Cardiology />} />
          <Route path="neurology" element={<Neurology />} />
          <Route path="orthopedic" element={<Orthopedic />} />
        </Route>
      </Routes>

      <Footer />
    </>
  );
}

export default App;