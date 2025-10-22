import React from "react";

const WeatherCard = React.memo(function WeatherCard({ weather, onClick }) {
  if (!weather) return null;
  const { name, main, weather: w } = weather;
  const desc = w && w[0] ? w[0].description : "";

  return (
    <div onClick={onClick} className="cursor-pointer p-4 border rounded shadow-sm hover:shadow-md">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">{name}</h3>
          <p className="text-sm text-gray-600 capitalize">{desc}</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold">{Math.round(main.temp)}°C</div>
          <div className="text-sm text-gray-500">
            Feels like {Math.round(main.feels_like)}°C
          </div>
        </div>
      </div>
    </div>
  );
});

export default WeatherCard;
