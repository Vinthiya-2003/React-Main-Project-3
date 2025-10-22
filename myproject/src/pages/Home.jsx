import React, { useState, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { fetchCurrentWeather, fetchForecast } from "../utils/api";
import WeatherCard from "../components/WeatherCard";

function Home() {
  const [query, setQuery] = useState("");
  const [current, setCurrent] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  async function fetchAll(q) {
    setLoading(true);
    setError(null);
    try {
      const [cur, fct] = await Promise.all([
        fetchCurrentWeather(q),
        fetchForecast(q),
      ]);
      setCurrent(cur);
      setForecast(fct);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || err.message || "Failed to fetch");
      setCurrent(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  }

  function onSearch(e) {
    e.preventDefault();
    if (!query.trim()) return;
    fetchAll(query.trim());
  }

  const summary = useMemo(() => {
    if (!forecast || !forecast.list) return null;
    const days = {};
    for (const item of forecast.list) {
      const d = new Date(item.dt * 1000).toISOString().slice(0, 10);
      if (!days[d]) days[d] = item;
      if (new Date(item.dt * 1000).getUTCHours() === 12) days[d] = item;
    }
    return Object.entries(days)
      .slice(0, 5)
      .map(([date, item]) => ({
        date,
        temp: item.main.temp,
        desc: item.weather[0].description,
      }));
  }, [forecast]);

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Weather Forecast App</h1>

      <form onSubmit={onSearch} className="flex gap-2 mb-4">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter city name"
          className="flex-1 p-2 border rounded"
        />
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">
          Search
        </button>
      </form>

      {loading && <div>Loading...</div>}
      {error && <div className="text-red-600">{error}</div>}

      {current && (
        <div className="mb-4">
          <WeatherCard
            weather={current}
            onClick={() => navigate(`/details/${encodeURIComponent(current.name)}`)}
          />
        </div>
      )}

      {summary && (
        <div>
          <h2 className="text-lg font-semibold mb-2">5-day summary</h2>
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
            {summary.map((s) => (
              <div key={s.date} className="p-3 border rounded text-center">
                <div className="font-medium">{s.date}</div>
                <div className="text-xl font-bold">{Math.round(s.temp)}°C</div>
                <div className="text-sm capitalize">{s.desc}</div>
              </div>
            ))}
          </div>
          <div className="mt-3">
            <Link
              to={`/details/${encodeURIComponent(current.name)}`}
              className="text-sm text-blue-600 underline"
            >
              Open detailed view
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
