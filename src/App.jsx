import { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  async function getWeather() {
    const api = await fetch(
      "https://api.weatherstack.com/current?access_key=7b59aa2add843f057b6194d7a46658dd&query=" +
        city,
    );

    const data = await api.json();

    setWeather(data);
  }

  return (
    <>
      <div className="container">
        <h1>🌦 Weather App</h1>

        <input
          type="text"
          placeholder="Enter city name"
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={getWeather}>Search</button>

        {weather && weather.current && (
          <div className="weather">
            <p>
              📍 {weather.location.name}, {weather.location.region}
            </p>
            <p>🌍 {weather.location.country}</p>
            <p>🌡 Temperature: {weather.current.temperature}°C</p>
            <p>🥵 Feels Like: {weather.current.feelslike}°C</p>
            <p>☁️ Condition: {weather.current.weather_descriptions}</p>
            <p>💨 Wind: {weather.current.wind_speed} km/h</p>
            <p>💧 Humidity: {weather.current.humidity}%</p>
            <p>👀 Visibility: {weather.current.visibility} km</p>
          </div>
        )}
      </div>
    </>
  );
}

export default App;
