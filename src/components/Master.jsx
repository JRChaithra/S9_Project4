import { Link, useLocation } from "react-router-dom";  // FIXED: Added Link + useLocation
import "../components/styles.css";

function Master() {
  const location = useLocation();  // For course state
  return (
    <div className="page">
      <nav className="navbar">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/about" className="nav-link">About</Link>
        <Link to="/contact" className="nav-link">Contact</Link>
        <Link to="/master" className="nav-link active">Master</Link>
      </nav>

      <div className="content">
        <h1>This is the Master page u know!!!!</h1>
        <p>I'm belongs to - {location.state?.course || 'CSE'}</p>  {/* Added as requested */}
      </div>
    </div>
  );
}

export default Master;

