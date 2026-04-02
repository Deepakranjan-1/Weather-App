import React from 'react';

const Loader = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', margin: '3rem 0' }}>
      <div className="spinner"></div>
      <p style={{ marginTop: '1rem', fontWeight: 500, opacity: 0.8 }}>Fetching weather data...</p>
    </div>
  );
};

export default Loader;
