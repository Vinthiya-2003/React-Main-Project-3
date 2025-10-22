import React, { useState, useEffect, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchForecast } from "../utils/api";

function ForecastDetail() {
  const { city } = useParams();
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchForecast(city);
        setForecast(data);
      } catch (err) {
        setError(err.response?.data?.message || err.message || "Failed to fetch");
      } finally {
        setLoading(false);
      }
    }
    if (city) load();
  }, [city]);

  const list = useMemo(() => forecast?.list?.slice(0, 10) || [], [forecast]);

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-xl font-semibold mb-4">
        Detailed forecast for {decodeURIComponent(city)}
      </h2>

      {loading && <div>Loading forecast...</div>}
      {error && <div className="text-red-600">{error}</div>}

      {!loading && list.length > 0 && (
        <div className="grid gap-3 mb-4">
          {list.map((item) => (
            <div key={item.dt} className="p-3 border rounded flex justify-between">
              <div>{new Date(item.dt * 1000).toLocaleString()}</div>
              <div className="text-right">
                <div className="font-bold">{Math.round(item.main.temp)}°C</div>
                <div className="text-sm capitalize">{item.weather[0].description}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-6">
        <Link to="/" className="text-blue-600 underline">
          Back to search
        </Link>
      </div>
    </div>
  );
}

export default ForecastDetail;
