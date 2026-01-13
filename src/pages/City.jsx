import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getWeather, getForecast } from "../api/weatherApi";

export default function City() {
  const { name } = useParams();
  const [unit, setUnit] = useState(localStorage.getItem("unit") || "metric");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);

  useEffect(() => {
  getWeather(name, unit).then((res) => setWeather(res.data));

  getForecast(name, unit).then((res) => {
    const daily = [];
    const seenDates = new Set();

    res.data.list.forEach((item) => {
      const date = item.dt_txt.split(" ")[0]; 
      if (!seenDates.has(date)) {
        daily.push(item);
        seenDates.add(date);
      }
    });

    setForecast(daily.slice(0, 5)); 
  });
}, [name, unit]);


  if (!weather) return <p>Ładowanie...</p>;

  return (
    <div className="container">
      <h2>{name}</h2>
      <p>Temperatura: {weather.main.temp}°</p>
      <p>Wiatr: {weather.wind.speed} m/s</p>
      <p>Zachmurzenie: {weather.clouds.all}%</p>

      <h3>Prognoza 5 dni</h3>
      {forecast.map((f, i) => (
        <div key={i} className="card">
          {f.dt_txt} – {f.main.temp}°
        </div>
      ))}
    </div>
  );
}
