// Import React hooks for managing state and side effects
import { useState, useEffect } from "react";

// Store the coordinates of the cities available in the dropdown
const cities = [
  { name: "Kathmandu", latitude: 27.7172, longitude: 85.3240 },
  { name: "London", latitude: 51.5072, longitude: -0.1276 },
  { name: "New York", latitude: 40.7128, longitude: -74.0060 },
  { name: "Tokyo", latitude: 35.6762, longitude: 139.6503 },
  { name: "Sydney", latitude: -33.8688, longitude: 151.2093 },
  { name: "Dubai", latitude: 25.2048, longitude: 55.2708 },
];

// Create the Home component
function Home() {

  // Store the selected city
  const [city, setCity] = useState("Kathmandu");

  // Read the saved temperature preference from Local Storage
  // If no preference exists, use Celsius as the default
  const [unit, setUnit] = useState(
    localStorage.getItem("weatherUnit") || "C"
  );

  // Store weather information returned by the API
  const [weather, setWeather] = useState(null);

  // Store the loading status while fetching weather data
  const [loading, setLoading] = useState(true);

  // Store error messages if the API request fails
  const [error, setError] = useState("");

  // Find the selected city's latitude and longitude
  const selectedCity = cities.find((item) => item.name === city);

  // Fetch weather data when the selected city changes
  useEffect(() => {

    // Define an asynchronous function to fetch weather data
    async function fetchWeather() {
      try {
        // Show the loading state before making the request
        setLoading(true);
        setError("");

        // Create the API URL using the selected city's coordinates
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${selectedCity.latitude}&longitude=${selectedCity.longitude}&current=temperature_2m,relative_humidity_2m,weather_code&timezone=auto`;

        // Request current weather data from the API
        const response = await fetch(url);

        // Check whether the API request was successful
        if (!response.ok) {
          throw new Error("Unable to fetch weather data.");
        }

        // Convert the API response into JavaScript data
        const data = await response.json();

        // Save the returned weather information
        setWeather(data.current);

      } catch (err) {
        // Display an error message if something goes wrong
        setError(err.message);

      } finally {
        // Stop displaying the loading message
        setLoading(false);
      }
    }

    // Execute the weather fetching function
    fetchWeather();

  // Run the effect when the selected city changes
  }, [city]);

  // Save the temperature preference whenever the unit changes
  useEffect(() => {

    // Store the selected unit in browser Local Storage
    localStorage.setItem("weatherUnit", unit);

  }, [unit]);

  // Convert Celsius temperature to Fahrenheit when needed
  const temperature =
    weather && unit === "F"
      ? (weather.temperature_2m * 9) / 5 + 32
      : weather?.temperature_2m;

  // Convert weather codes into readable descriptions
  function getWeatherDescription(code) {
    if (code === 0) return "Clear Sky";
    if (code === 1) return "Mainly Clear";
    if (code === 2) return "Partly Cloudy";
    if (code === 3) return "Overcast";
    if (code >= 45 && code <= 48) return "Foggy";
    if (code >= 51 && code <= 67) return "Rainy";
    if (code >= 71 && code <= 77) return "Snowy";
    if (code >= 80 && code <= 82) return "Rain Showers";
    if (code >= 85 && code <= 86) return "Snow Showers";
    if (code >= 95) return "Thunderstorm";

    return "Weather Conditions";
  }

  // Display the weather dashboard
  return (
    <main className="home-container">

      {/* Welcome heading */}
      <section className="welcome-section">
        <p className="small-heading">LIVE WEATHER DASHBOARD</p>
        <h1>Weather Around the World</h1>
        <p>Check the current weather in your favorite cities.</p>
      </section>

      {/* Weather dashboard card */}
      <section className="weather-card">

        {/* City selection control */}
        <div className="control-section">
          <label htmlFor="city-select">Choose a City</label>

          <select
            id="city-select"
            value={city}
            onChange={(event) => setCity(event.target.value)}
          >
            {/* Display all available cities */}
            {cities.map((item) => (
              <option key={item.name} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        {/* Temperature unit preference control */}
        <div className="unit-section">
          <span>Temperature Unit</span>

          <div className="unit-buttons">
            <button
              type="button"
              className={unit === "C" ? "active-unit" : ""}
              onClick={() => setUnit("C")}
            >
              °C
            </button>

            <button
              type="button"
              className={unit === "F" ? "active-unit" : ""}
              onClick={() => setUnit("F")}
            >
              °F
            </button>
          </div>
        </div>

        {/* Display loading message while data is being fetched */}
        {loading && <p className="status-message">Loading weather...</p>}

        {/* Display an error if the API request fails */}
        {error && <p className="error-message">{error}</p>}

        {/* Display weather data when available */}
        {!loading && !error && weather && (
          <div className="weather-display">

            {/* Display selected city */}
            <h2>{city}</h2>

            {/* Display temperature */}
            <div className="temperature">
              {temperature.toFixed(1)}°{unit}
            </div>

            {/* Display current weather condition */}
            <p className="weather-condition">
              {getWeatherDescription(weather.weather_code)}
            </p>

            {/* Display humidity information */}
            <div className="weather-details">
              <div className="weather-detail">
                <span className="detail-icon">💧</span>
                <p>Humidity</p>
                <h3>{weather.relative_humidity_2m}%</h3>
              </div>

              <div className="weather-detail">
                <span className="detail-icon">🌡️</span>
                <p>Temperature</p>
                <h3>
                  {temperature.toFixed(1)}°{unit}
                </h3>
              </div>

              <div className="weather-detail">
                <span className="detail-icon">🌤️</span>
                <p>Condition</p>
                <h3>{getWeatherDescription(weather.weather_code)}</h3>
              </div>
            </div>

          </div>
        )}

      </section>

      {/* Information about the dashboard */}
      <section className="footer-note">
        <p>Weather information is updated using a live weather API.</p>
      </section>

    </main>
  );
}

// Export Home so it can be used in App.jsx
export default Home;