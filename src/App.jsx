// Import routing components from React Router
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Import the shared Navbar component
import Navbar from "./components/Navbar";

// Import the three page components
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

// Import the application styles
import "./App.css";

// Create the main application component
function App() {
  return (
    // BrowserRouter enables client-side navigation
    <BrowserRouter>

      {/* Display the shared navigation bar on every route */}
      <Navbar />

      {/* Configure the application routes */}
      <Routes>

        {/* Homepage route */}
        <Route path="/" element={<Home />} />

        {/* About page route */}
        <Route path="/about" element={<About />} />

        {/* Contact page route */}
        <Route path="/contact" element={<Contact />} />

      </Routes>

    </BrowserRouter>
  );
}

// Export the main application
export default App;