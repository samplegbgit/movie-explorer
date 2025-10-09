import { useEffect, useState } from "react";
import axios from "axios";
import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";
import ForecastCard from "../components/ForecastCard";

export default function Home() {
  const [city, setCity] = useState("Delhi"); // default city
  const [data, setData] = useState(null);    // current weather
  const [forecast, setForecast] = useState([]); // 5-day forecast

  // Default public API key (for demo/testing)
  const API_KEY = "b6907d289e10d714a6e88b30761fae22";

  // Fetch current weather + 5-day forecast
  const fetchWeather = async (cityName) => {
    try {
      const [currentRes, forecastRes] = await Promise.all([
        axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}`
        ),
        axios.get(
          `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=${API_KEY}`
        ),
      ]);

      setData(currentRes.data);

      // Filter forecast: pick one entry per day (12:00:00)
      const dailyForecast = forecastRes.data.list.filter((item) =>
        item.dt_txt.includes("12:00:00")
      );
      setForecast(dailyForecast);

    } catch (error) {
      console.error("Error fetching weather:", error);
      setData(null);
      setForecast([]);
    }
  };

  // Fetch default city on page load
  useEffect(() => {
    fetchWeather(city);
  }, []);
}
