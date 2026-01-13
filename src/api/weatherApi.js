import axios from 'axios';

const API_KEY = 'f7ead52713ec766e11f33454fff3152d';

export function getWeather(city, unit) {
  return axios.get('https://api.openweathermap.org/data/2.5/weather', {
    params: { q: city, units: unit, appid: API_KEY }
  });
}

export function getForecast(city, unit) {
  return axios.get('https://api.openweathermap.org/data/2.5/forecast', {
    params: { q: city, units: unit, appid: API_KEY }
  });
}
