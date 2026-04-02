import React, { useState } from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <form 
      onSubmit={handleSubmit} 
      style={{ position: 'relative', width: '100%', marginBottom: '2rem' }}
    >
      <input
        type="text"
        placeholder="Search city, state, or country..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          width: '100%',
          padding: '1rem 3.5rem 1rem 1.5rem',
          fontSize: '1rem',
          borderRadius: 'var(--radius-full)',
          border: '1px solid var(--border-light)',
          background: 'rgba(255, 255, 255, 0.2)',
          backdropFilter: 'blur(10px)',
          color: 'inherit',
          outline: 'none',
          boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.05)',
          transition: 'all 0.3s ease'
        }}
        onFocus={(e) => {
          e.target.style.background = 'rgba(255, 255, 255, 0.3)';
          e.target.style.boxShadow = '0 0 0 2px var(--border-light)';
        }}
        onBlur={(e) => {
          e.target.style.background = 'rgba(255, 255, 255, 0.2)';
          e.target.style.boxShadow = 'inset 0 2px 4px rgba(0,0,0,0.05)';
        }}
      />
      <button
        type="submit"
        style={{
          position: 'absolute',
          right: '0.5rem',
          top: '50%',
          transform: 'translateY(-50%)',
          background: 'transparent',
          border: 'none',
          padding: '0.5rem',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'inherit',
          opacity: 0.7,
          transition: 'opacity 0.2s ease'
        }}
        onMouseEnter={(e) => e.currentTarget.style.opacity = 1}
        onMouseLeave={(e) => e.currentTarget.style.opacity = 0.7}
      >
        <Search size={22} />
      </button>
    </form>
  );
};

export default SearchBar;
