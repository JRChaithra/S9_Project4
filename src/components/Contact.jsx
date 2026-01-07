import { Link, useLocation } from "react-router-dom";  
import "./styles.css";

function Contact() {
  const location = useLocation();  
  return (
    <div className="page">
      <nav className="navbar">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/about" className="nav-link">About</Link>
        <Link to="/contact" className="nav-link active">Contact</Link>
        <Link to="/master" className="nav-link">Master</Link>
      </nav>

      <div className="content">
        <h1 className="main-title">Get in Touch</h1>
        <p>I'm belongs to - {location.state?.course || 'CSE'}</p>  {/* ADDED */}
        <p className="subtitle">
          Feel free to reach out for collaborations or queries
        </p>

        <div className="contact-card">
          <img src="/image.jpg" alt="Profile" className="profile-img" />

          <div className="profile-info">
            <div className="info-row">
              <span className="label">ID</span>
              <span className="value">123456789</span>
            </div>

            <div className="info-row">
              <span className="label">Name</span>
              <span className="value">Your Name</span>
            </div>

            <div className="info-row">
              <span className="label">Location</span>
              <span className="value">Tādepalle, Andhra Pradesh, India</span>
            </div>

            <div className="info-row">
              <span className="label">Email</span>
              <span className="value">your.email@example.com</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
