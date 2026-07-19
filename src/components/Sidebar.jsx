import React from 'react';
import './Sidebar.css';

function Sidebar({ selectedCategory, setSelectedCategory, isDarkMode }) {
  const categories = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'getting-started', label: 'Getting Started', icon: '🚀' },
    { id: 'features', label: 'Features', icon: '✨' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
    { id: 'account', label: 'Account', icon: '👤' },
    { id: 'playback', label: 'Playback & Streaming', icon: '▶️' },
    { id: 'troubleshooting', label: 'Troubleshooting', icon: '🔧' },
    { id: 'faq', label: 'FAQ', icon: '❓' },
  ];

  return (
    <aside className="sidebar">
      <nav className="nav">
        {categories.map((category) => (
          <button
            key={category.id}
            className={`nav-item ${selectedCategory === category.id ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category.id)}
          >
            <span className="nav-icon">{category.icon}</span>
            <span className="nav-label">{category.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
