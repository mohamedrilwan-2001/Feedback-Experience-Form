import React from 'react';
import '../styles/ThemeToggle.css';

function ThemeToggle({ toggle, darkMode }) {
  return (
    <button onClick={toggle} className="theme-toggle">
      {darkMode ? '🌙 Dark Mode' : '☀️ Light Mode'}
    </button>
  );
}

export default ThemeToggle;