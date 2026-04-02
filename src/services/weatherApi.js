import axios from 'axios';

const GEO_API_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_API_URL = 'https://api.open-meteo.com/v1/forecast';

export const fetchWeatherData = async (query) => {
  try {
    const geoResponse = await axios.get(GEO_API_URL, {
      params: { name: query, count: 1, language: 'en', format: 'json' }
    });

    if (!geoResponse.data.results || geoResponse.data.results.length === 0) {
      throw new Error('Location not found. Please try again.');
    }

    const location = geoResponse.data.results[0];
    const { latitude, longitude, name, admin1, country } = location;

    const weatherResponse = await axios.get(WEATHER_API_URL, {
      params: {
        latitude,
        longitude,
        current: 'temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,is_day',
        timezone: 'auto'
      }
    });

    const current = weatherResponse.data.current;

    return {
      location: { name, state: admin1, country, lat: latitude, lon: longitude },
      current: {
        temp: current.temperature_2m,
        feelsLike: current.apparent_temperature,
        humidity: current.relative_humidity_2m,
        windSpeed: current.wind_speed_10m,
        weatherCode: current.weather_code,
        isDay: current.is_day,
        time: current.time
      }
    };
  } catch (error) {
    if (error.response) {
      throw new Error('Failed to fetch weather data. API error.');
    } else {
      throw error;
    }
  }
};
