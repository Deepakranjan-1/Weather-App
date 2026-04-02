# ☔ Weather Forecast Web App

A modern, highly-polished, and production-ready Weather Forecasting web application. Built to deliver real-time weather details in an elegant user interface utilizing React and dynamic glassmorphism aesthetics.

## ✨ Features

- **Real-Time Data**: Get accurate weather metrics, including temperature, "feels like" temperature, wind speed, and humidity.
- **Location Search**: Look up weather data easily by searching across cities, states, and countries.
- **Dynamic Backgrounds**: The application fluidly transitions between gorgeous gradient backdrops (Sunny, Cloudy, Rainy, Snowy, etc.) to match the current condition outdoors.
- **Unit Toggle**: Toggle seamlessly between Celsius (°C) and Fahrenheit (°F).
- **Modern UI/UX**: Designed meticulously with custom typography (Inter font), beautifully frosted glass cards, and soft rendering micro-animations.
- **Rich Icons**: Context-aware, scalable SVG icons utilized to represent specific weather conditions accurately.

## 🛠 Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite (configured to compile JSX directly from standard `.js` files)
- **Data Fetching**: Axios
- **Icons**: Lucide-React
- **Date Formatting**: `date-fns`
- **APIs Used**: 
  - [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api) for robust location search.
  - [Open-Meteo Forecast API](https://open-meteo.com/en/docs) for accurate meterological data fetching (without requiring complex API keys).

## 🗂 Project Structure

```text
d:\Weather App\
├── index.html           # Main markup entry including favicon
├── package.json         # Project dependencies
├── vite.config.js       # Custom Vite configuration loading .js extensions
└── src/
    ├── main.js          # React DOM entry point
    ├── App.js           # Core routing, search logic, and global app states
    ├── index.css        # Global CSS variables, animations, and typography
    ├── components/
    │   ├── Loader.js      # Minimalist loading state spinner
    │   ├── SearchBar.js   # Custom frosted-glass input component
    │   └── WeatherCard.js # Primary display component for real-time data
    ├── services/
    │   └── weatherApi.js  # Async integration orchestrating the API logic
    └── utils/
        └── weatherCodes.js # Mappings between weather codes and dynamic styles
```

## 🚀 Getting Started

1. **Install Dependencies**
   Navigate to the project root and install all node modules:
   ```bash
   npm install
   ```

2. **Run the Development Server**
   Spin up the lightning-fast Vite environment:
   ```bash
   npm run dev
   ```

3. **View the Application**
   Open your browser and navigate to the local server (usually `http://localhost:5173`).

## 🎨 Design Philosophy

This project was developed with a heavy emphasis on front-end aesthetics. It avoids standard, generic CSS templates and instead builds up a highly bespoke, premium interface. Careful attention was paid to padding, typographic hierarchy, responsive scale bindings, and subtle interactive user feedback mechanisms.