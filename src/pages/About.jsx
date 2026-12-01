// Create the About page component
function About() {
  return (
    // Main container for the About page
    <main className="page-container">

      {/* About page heading */}
      <section className="page-heading">
        <p className="small-heading">ABOUT OUR APPLICATION</p>
        <h1>About WeatherWise</h1>
      </section>

      {/* Information about the weather application */}
      <section className="about-card">

        <h2>Our Project</h2>

        <p>
          WeatherWise is a responsive weather application developed
          using React. It provides current weather information for
          different cities around the world.
        </p>

        <p>
          Users can select a city to view its temperature, humidity,
          and weather conditions. The application also allows users
          to switch between Celsius and Fahrenheit.
        </p>

        <h2>Technology Stack</h2>

        {/* List of technologies used to build the application */}
        <ul className="technology-list">
          <li><strong>React:</strong> Builds the user interface.</li>
          <li><strong>React Router:</strong> Handles page navigation.</li>
          <li><strong>JavaScript:</strong> Handles application logic.</li>
          <li><strong>CSS:</strong> Styles the responsive layout.</li>
          <li><strong>Open-Meteo API:</strong> Provides live weather data.</li>
          <li><strong>Local Storage:</strong> Saves the temperature preference.</li>
          <li><strong>Vite:</strong> Provides the development environment.</li>
        </ul>

        <h2>Project Objective</h2>

        <p>
          The objective of this application is to demonstrate React
          components, client-side routing, asynchronous API requests,
          state management, and browser-based data persistence.
        </p>

      </section>

    </main>
  );
}

// Export the About page
export default About;