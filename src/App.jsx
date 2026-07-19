import React, { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import HelpContent from './components/HelpContent';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('kidzvidz-dark-mode');
    return saved !== null ? JSON.parse(saved) : false;
  });
  const [selectedCategory, setSelectedCategory] = useState('home');
  const [helpContent, setHelpContent] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    document.body.classList.toggle('dark', isDarkMode);
    localStorage.setItem('kidzvidz-dark-mode', JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  useEffect(() => {
    fetchHelpContent();
  }, [selectedCategory]);

  const fetchHelpContent = async () => {
    setLoading(true);
    try {
      const response = await fetch(`https://kidzvidz.uk/help/api/${selectedCategory}`);
      const data = await response.json();
      setHelpContent(data);
    } catch (error) {
      console.error('Error fetching help content:', error);
      setHelpContent([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <Header isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <div className="main-content">
        <Sidebar selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} isDarkMode={isDarkMode} />
        <HelpContent content={helpContent} loading={loading} isDarkMode={isDarkMode} searchQuery={searchQuery} />
      </div>
    </div>
  );
}

export default App;
