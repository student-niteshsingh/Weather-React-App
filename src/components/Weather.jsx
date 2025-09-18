import "./Weather.css";
import { useState, useEffect } from "react";
const Weather = () => {
  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  const [weatherData, setWeatherData] = useState({});
  const [city, setCity] = useState("");

  const SearchCity = async (city) => {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error("City not found! Please enter a valid city name.");
      }

      const data = await response.json();

      const Weatherdetails = {
        tempreature: data.main.temp,
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        tempDescription: data.weather[0].description,
        location: data.name,
        pressure: data.main.pressure,
        icon: data.weather[0].icon,
      };

      setWeatherData(Weatherdetails);
      setCity("");
    } catch (error) {
      alert(error.message);
    }
  };

  useEffect(() => {
    SearchCity("Delhi");
  }, []);

  const handleCityInput = (event) => {
    const cityName = event.target.value;

    setCity(cityName);
  };

  return (
    <div className="weather-app">
      <div className="weather-card">
        <h1 className="app-title">Weather App</h1>

        <div className="search-box">
          <input
            type="text"
            placeholder="Enter city name "
            id="city-input"
            value={city}
            onChange={handleCityInput}
          />
          <button
            onClick={() => {
              SearchCity(city);
            }}
          >
            Search
          </button>
        </div>

        <div className="weather-info">
          <div className="temperature">
            <p className="city-name" id="city-name">
              {weatherData.location}
            </p>
            <h2 id="temp">{weatherData.tempreature}°C</h2>
            <p id="desc">{weatherData.tempDescription}</p>
          </div>
          <div className="weather-icon">
            <img
              src={`https://openweathermap.org/img/wn/${weatherData.icon}@2x.png`}
              alt="Weather Icon"
            />
          </div>
        </div>

        <div className="additional-info">
          <div className="info-box">
            <h3>Humidity</h3>
            <p id="humidity">{weatherData.humidity}%</p>
          </div>
          <div className="info-box">
            <h3>Wind</h3>
            <p id="wind">{weatherData.windSpeed} km/h</p>
          </div>
          <div className="info-box">
            <h3>Pressure</h3>
            <p id="pressure">{weatherData.pressure} hPa</p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Weather;
