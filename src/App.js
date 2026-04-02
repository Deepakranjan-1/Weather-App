import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar.js';
import WeatherCard from './components/WeatherCard.js';
import Loader from './components/Loader.js';
import { fetchWeatherData } from './services/weatherApi.js';
import { getWeatherInfo } from './utils/weatherCodes.js';

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [bgClass, setBgClass] = useState('bg-default');

  const handleSearch = async (query) => {
    setLoading(true);
    setError(null);
    try {
      const weatherData = await fetchWeatherData(query);
      setData(weatherData);
      
      const { current } = weatherData;
      const info = getWeatherInfo(current.weatherCode, current.isDay);
      setBgClass(info.bgClass);
    } catch (err) {
      setError(err.message || 'An error occurred while fetching weather.');
      setData(null);
      setBgClass('bg-default');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleSearch('New York');
  }, []);

  return (
    <div className={`weather-app-container ${bgClass}`}>
      <div style={{ width: '100%', maxWidth: '480px', margin: '0 auto', paddingTop: '4vh' }}>
        <h1 className="title fade-in" style={{
          color: bgClass.includes('bg-sunny') || bgClass.includes('bg-snowy') || bgClass.includes('bg-cloudy') 
            ? 'var(--text-dark)' 
            : 'var(--text-light)',
          transition: 'color 0.5s ease',
          textShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          Weather Forecast
        </h1>
        
        <SearchBar onSearch={handleSearch} />

        {loading && <Loader />}
        
        {error && !loading && (
          <div className="fade-in" style={{ 
            background: 'rgba(239, 68, 68, 0.9)', 
            color: 'white', 
            padding: '1rem', 
            borderRadius: 'var(--radius-md)',
            textAlign: 'center',
            marginBottom: '1rem',
            boxShadow: 'var(--shadow-md)'
          }}>
            {error}
          </div>
        )}

        {!loading && !error && data && <WeatherCard data={data} />}
      </div>
    </div>
  );
}

export default App;
