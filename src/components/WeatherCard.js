import React, { useState } from 'react';
import { Droplets, Wind, Thermometer, MapPin } from 'lucide-react';
import { format } from 'date-fns';
import { getWeatherInfo } from '../utils/weatherCodes.js';

const WeatherCard = ({ data }) => {
  const [isCelsius, setIsCelsius] = useState(true);

  if (!data) return null;

  const { location, current } = data;
  const weatherInfo = getWeatherInfo(current.weatherCode, current.isDay);
  const WeatherIcon = weatherInfo.icon;

  const currentTemp = isCelsius ? current.temp : (current.temp * 9/5) + 32;
  const feelsLikeTemp = isCelsius ? current.feelsLike : (current.feelsLike * 9/5) + 32;
  const tempUnit = isCelsius ? '°C' : '°F';

  const toggleUnit = () => setIsCelsius(!isCelsius);
  
  const locationString = [location.name, location.state, location.country]
    .filter(Boolean)
    .join(', ');

  const currentDate = new Date(current.time || new Date());

  return (
    <div className="glass-card fade-in">
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', textAlign: 'center' }}>
          <MapPin size={24} /> {locationString}
        </h2>
        <p style={{ fontSize: '0.9rem', opacity: 0.8, marginTop: '0.5rem' }}>
          {format(currentDate, "EEEE, MMMM d, yyyy | h:mm a")}
        </p>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2rem', marginBottom: '2rem' }}>
        <div style={{ transform: 'scale(1.2)' }}>
          <WeatherIcon size={80} strokeWidth={1.5} />
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start' }}>
            <span style={{ fontSize: '4.5rem', fontWeight: 700, lineHeight: 1, letterSpacing: '-0.05em' }}>
              {Math.round(currentTemp)}
            </span>
            <div style={{ display: 'flex', flexDirection: 'column', marginLeft: '0.5rem' }}>
              <button 
                onClick={toggleUnit}
                style={{ 
                  background: 'none', border: 'none', color: 'inherit',
                  fontSize: '1.5rem', fontWeight: 600, cursor: 'pointer',
                  opacity: isCelsius ? 1 : 0.5, padding: '0.2rem', lineHeight: 1
                }}
              >
                °C
              </button>
              <button 
                onClick={toggleUnit}
                style={{ 
                  background: 'none', border: 'none', color: 'inherit',
                  fontSize: '1.5rem', fontWeight: 600, cursor: 'pointer',
                  opacity: !isCelsius ? 1 : 0.5, padding: '0.2rem', lineHeight: 1
                }}
              >
                °F
              </button>
            </div>
          </div>
          <p style={{ fontSize: '1.25rem', fontWeight: 500, marginTop: '0.5rem', textTransform: 'capitalize' }}>
            {weatherInfo.label}
          </p>
        </div>
      </div>

      <div style={{ 
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem',
        borderTop: '1px solid var(--border-light)', paddingTop: '1.5rem'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
          <Thermometer size={24} opacity={0.8} />
          <span style={{ fontSize: '0.85rem', opacity: 0.8 }}>Feels Like</span>
          <span style={{ fontWeight: 600 }}>{Math.round(feelsLikeTemp)}{tempUnit}</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
          <Droplets size={24} opacity={0.8} />
          <span style={{ fontSize: '0.85rem', opacity: 0.8 }}>Humidity</span>
          <span style={{ fontWeight: 600 }}>{current.humidity}%</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
          <Wind size={24} opacity={0.8} />
          <span style={{ fontSize: '0.85rem', opacity: 0.8 }}>Wind</span>
          <span style={{ fontWeight: 600 }}>{Math.round(current.windSpeed)} km/h</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
