import { useLocation, Link } from "react-router-dom";  // FIXED: Added Link import

function About() {
  const location = useLocation();
  return (
    <div className="page">
      <nav className="navbar">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/about" className="nav-link active">About</Link>
        <Link to="/contact" className="nav-link">Contact</Link>
        <Link to="/master" className="nav-link">Master</Link>
      </nav>

      <div className="content">
        <h1>About Me</h1>
        <p>This page describes information about the project and developer.</p>
        <p>I'm belongs to - {location.state?.course || 'CSE'}</p>
      </div>
    </div>
  );
}

export default About;
