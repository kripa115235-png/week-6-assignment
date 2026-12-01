// Import React to enable React functionality
import React from "react";

// Import ReactDOM to render the application
import ReactDOM from "react-dom/client";

// Import the main App component
import App from "./App";

// Import global styles
import "./index.css";

// Render the React application inside the HTML root element
ReactDOM.createRoot(document.getElementById("root")).render(
  // StrictMode helps identify potential problems during development
  <React.StrictMode>
    <App />
  </React.StrictMode>
);