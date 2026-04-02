import { 
  Sun, CloudSun, Cloud, CloudRain, CloudDrizzle, 
  CloudLightning, Snowflake, Wind, CloudFog, Moon
} from 'lucide-react';

export const getWeatherInfo = (code, isDay) => {
  if (code === 0) return { label: 'Clear sky', icon: isDay ? Sun : Moon, bgClass: isDay ? 'bg-sunny' : 'bg-night' };
  if (code === 1) return { label: 'Mainly clear', icon: isDay ? CloudSun : Moon, bgClass: isDay ? 'bg-sunny' : 'bg-night' };
  if (code === 2) return { label: 'Partly cloudy', icon: isDay ? CloudSun : Cloud, bgClass: isDay ? 'bg-sunny' : 'bg-night' };
  if (code === 3) return { label: 'Overcast', icon: Cloud, bgClass: 'bg-cloudy' };
  if ([45, 48].includes(code)) return { label: 'Fog', icon: CloudFog, bgClass: 'bg-cloudy' };
  if ([51, 53, 55, 56, 57].includes(code)) return { label: 'Drizzle', icon: CloudDrizzle, bgClass: 'bg-rainy' };
  if ([61, 63, 65, 66, 67].includes(code)) return { label: 'Rain', icon: CloudRain, bgClass: 'bg-rainy' };
  if ([71, 73, 75, 77, 85, 86].includes(code)) return { label: 'Snowfall', icon: Snowflake, bgClass: 'bg-snowy' };
  if ([80, 81, 82].includes(code)) return { label: 'Rain showers', icon: CloudRain, bgClass: 'bg-rainy' };
  if ([95, 96, 99].includes(code)) return { label: 'Thunderstorm', icon: CloudLightning, bgClass: 'bg-rainy' };
  return { label: 'Unknown', icon: isDay ? Sun : Moon, bgClass: 'bg-default' };
};
