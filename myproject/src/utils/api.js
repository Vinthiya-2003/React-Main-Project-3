import axios from "axios";

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || "REPLACE_WITH_YOUR_API_KEY";
const BASE = "https://api.openweathermap.org/data/2.5";

export async function fetchCurrentWeather(q) {
  const res = await axios.get(`${BASE}/weather`, {
    params: { q, appid: API_KEY, units: "metric" },
  });
  return res.data;
}

export async function fetchForecast(q) {
  const res = await axios.get(`${BASE}/forecast`, {
    params: { q, appid: API_KEY, units: "metric" },
  });
  return res.data;
}
