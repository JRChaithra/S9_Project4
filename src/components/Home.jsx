import { Link, useLocation } from "react-router-dom";  // FIXED: Both imports

function Home() {
  const location = useLocation();  // Moved BEFORE JSX usage
  return (
    <div className="page">
      <nav className="navbar">
        <Link to="/" className="nav-link active">Home</Link>
        <Link to="/about" className="nav-link">About</Link>
        <Link to="/contact" className="nav-link">Contact</Link>
        <Link to="/master" className="nav-link">Master</Link>
      </nav>

      <div className="content">
        <h1>Welcome</h1>
        <p>This is the Home Page of our React Application.</p>
        <p>I belong to - {location.state?.course || 'CSE'}</p>
      </div>
    </div>
  );
}

export default Home;
