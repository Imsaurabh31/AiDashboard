import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import './Header.css';

function Header({ darkMode, toggleDarkMode }) {
  const { searchTerm, setSearch, filters, setFilter } = useDashboard();

  return (
    <header className="header">
      <div className="header-left">
        <h1 className="header-title">
          <span className="ai-badge">AI</span>
          Analytics Dashboard
        </h1>
        <p className="header-subtitle">Real-time insights powered by artificial intelligence</p>
      </div>
      
      <div className="header-center">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search analytics, users, reports..."
            value={searchTerm}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
          <div className="search-icon">🔍</div>
        </div>
      </div>
      
      <div className="header-right">
        <div className="filter-group">
          <select 
            value={filters.dateRange} 
            onChange={(e) => setFilter('dateRange', e.target.value)}
            className="filter-select"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
          
          <select 
            value={filters.category} 
            onChange={(e) => setFilter('category', e.target.value)}
            className="filter-select"
          >
            <option value="all">All Categories</option>
            <option value="premium">Premium</option>
            <option value="basic">Basic</option>
            <option value="pro">Pro</option>
          </select>
        </div>
        
        <button 
          onClick={toggleDarkMode}
          className="theme-toggle"
          title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
        
        <div className="user-menu">
          <div className="user-avatar">
            <span>AI</span>
          </div>
          <div className="user-info">
            <span className="user-name">AI Assistant</span>
            <span className="user-role">Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;