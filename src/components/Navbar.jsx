// Import NavLink to navigate between pages without reloading the browser
import { NavLink } from "react-router-dom";

// Create the shared navigation bar component
function Navbar() {
  return (
    // Main navigation container
    <nav className="navbar">
      {/* Application name displayed on the left */}
      <div className="nav-logo">WeatherWise</div>

      {/* Links to the three pages of the application */}
      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>
    </nav>
  );
}

// Export Navbar so it can be used in App.jsx
export default Navbar;