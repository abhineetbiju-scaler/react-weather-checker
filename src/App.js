import React, { useState } from 'react';
import WeatherCard from './WeatherCard';
import './App.css';

// paste key from openweathermap.org
const API_KEY = process.env.REACT_APP_WEATHER_KEY;

function App() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [unit, setUnit] = useState("C"); // "C" or "F"
  const [lastSearched, setLastSearched] = useState([]);

  function handleSearch() {
    if (city.trim() === "") {
      return;
    }

    setLoading(true);
    setError("");
    setWeatherData(null);

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error("City not found");
        }
        return response.json();
      })
      .then((data) => {
        setWeatherData({
          city: data.name,
          temp: data.main.temp,
          condition: data.weather[0].description,
          icon: data.weather[0].icon,
        });

        // add to recent searches (keep max 5, no duplicates)
        setLastSearched((prev) => {
          const filtered = prev.filter(
            (item) => item.toLowerCase() !== data.name.toLowerCase()
          );
          return [data.name, ...filtered].slice(0, 5);
        });

        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }

  function handleKeyPress(e) {
    if (e.key === "Enter") {
      handleSearch();
    }
  }

  function toggleUnit() {
    if (unit === "C") {
      setUnit("F");
    } else {
      setUnit("C");
    }
  }

  function convertTemp(tempCelsius) {
    if (unit === "F") {
      return ((tempCelsius * 9) / 5 + 32).toFixed(1);
    }
    return tempCelsius.toFixed(1);
  }

  function handleRecentClick(cityName) {
    setCity(cityName);
    // trigger a search right away with that city
    setLoading(true);
    setError("");
    setWeatherData(null);

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`;

    fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error("City not found");
        }
        return response.json();
      })
      .then((data) => {
        setWeatherData({
          city: data.name,
          temp: data.main.temp,
          condition: data.weather[0].description,
          icon: data.weather[0].icon,
        });
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }

  return (
    <div className="app">
      <h1>Weather Checker</h1>

      <div className="search-area">
        <input
          type="text"
          placeholder="Type a city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyPress}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      {lastSearched.length > 0 && (
        <div className="recent-searches">
          <p>Recent:</p>
          <div className="recent-chips">
            {lastSearched.map((item, index) => (
              <span
                key={index}
                className="chip"
                onClick={() => handleRecentClick(item)}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      )}

      {loading && <p className="loading-msg">Loading...</p>}

      {error && <p className="error-msg">{error}</p>}

      {weatherData && (
        <div className="result-area">
          <WeatherCard
            city={weatherData.city}
            temp={convertTemp(weatherData.temp)}
            condition={weatherData.condition}
            icon={weatherData.icon}
            unit={unit}
          />
          <button className="toggle-btn" onClick={toggleUnit}>
            Switch to °{unit === "C" ? "F" : "C"}
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
