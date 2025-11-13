import React, { useState, useEffect } from "react";
import "./Weather.css";

function Weather() {
  const [city, setCity] = useState("Delhi");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "dd5a073bf523398954a624e247534351";

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const response = await fetch(
          `https//api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        if (!response.ok) {
          throw new Error("City not found");
        }

        const result = await response.json();
        setData(result);
        setError("");
      } catch (err) {
        setError(err.message);
        setData(null);
      }
    };

    fetchWeather();
  }, [city]);

  return (
    <div className="weather-card">
      <h2>🌤 Weather App</h2>
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city name..."
      />

      {error && <p className="error">{error}</p>}

      {data ? (
        <div className="details">
          <h3>{data.name}</h3>
          <p>🌡 Temperature: {data.main.temp} °C</p>
          <p>💧 Humidity: {data.main.humidity}%</p>
          <p>🌬 Wind Speed: {data.wind.speed} m/s</p>
          <p>☁ Condition: {data.weather[0].description}</p>
        </div>
      ) : !error ? (
        <p>Loading weather...</p>
      ) : null}
    </div>
  );
}

export default Weather;