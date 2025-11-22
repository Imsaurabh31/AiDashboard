import React, { useState, useEffect } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import { DashboardProvider } from './context/DashboardContext';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setDarkMode(true);
      document.body.classList.add('dark');
    }

    // Simulate loading
    setTimeout(() => setLoading(false), 2000);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle('dark');
    localStorage.setItem('theme', !darkMode ? 'dark' : 'light');
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-content">
          <div className="ai-logo">
            <div className="logo-circle"></div>
            <div className="logo-pulse"></div>
          </div>
          <h2>AI Dashboard</h2>
          <p>Initializing Analytics Engine...</p>
          <div className="loading-bar">
            <div className="loading-progress"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <DashboardProvider>
      <div className="App">
        <Dashboard darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      </div>
    </DashboardProvider>
  );
}

export default App;