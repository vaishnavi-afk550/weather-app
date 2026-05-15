import React, { useState } from "react";

const Weather = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  // Your API Key
  const API_KEY = "91e5937c7f9f1a345998e0caf798a115";

  const getWeather = async () => {
    if (city === "") {
      setError("Please enter city name");
      return;
    }

    try {
      setError("");

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      const data = await response.json();

      if (data.cod === "404") {
        setError("City not found");
        setWeather(null);
      } else {
        setWeather(data);
      }
    } catch (err) {
      setError("Something went wrong");
    }
  };

  return (
    <div className="weather-container">
      <h1>Weather App</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={getWeather}>Search</button>
      </div>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-card">
          <h2>
            {weather.name}, {weather.sys.country}
          </h2>

          <h3>{weather.main.temp}°C</h3>

          <p>
            <strong>Weather:</strong>{" "}
            {weather.weather[0].description}
          </p>

          <p>
            <strong>Humidity:</strong>{" "}
            {weather.main.humidity}%
          </p>

          <p>
            <strong>Wind Speed:</strong>{" "}
            {weather.wind.speed} km/h
          </p>
        </div>
      )}
    </div>
  );
};

export default Weather;