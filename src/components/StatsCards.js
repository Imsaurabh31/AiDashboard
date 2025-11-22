import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import './StatsCards.css';

function StatsCards() {
  const { data, loading } = useDashboard();
  
  if (loading) {
    return (
      <div className="stats-grid">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="stat-card loading">
            <div className="loading-shimmer"></div>
          </div>
        ))}
      </div>
    );
  }

  const stats = [
    {
      title: 'Total Revenue',
      value: `$${data.metrics?.totalRevenue?.toLocaleString() || '0'}`,
      change: `+${data.metrics?.growth?.revenue || '0'}%`,
      icon: '💰',
      color: 'primary',
      trend: 'up'
    },
    {
      title: 'Active Users',
      value: data.metrics?.totalUsers?.toLocaleString() || '0',
      change: `+${data.metrics?.growth?.users || '0'}%`,
      icon: '👥',
      color: 'secondary',
      trend: 'up'
    },
    {
      title: 'Conversion Rate',
      value: `${data.metrics?.conversionRate || '0'}%`,
      change: `+${data.metrics?.growth?.conversion || '0'}%`,
      icon: '📈',
      color: 'success',
      trend: 'up'
    },
    {
      title: 'Avg Order Value',
      value: `$${data.metrics?.avgOrderValue || '0'}`,
      change: `+${data.metrics?.growth?.orders || '0'}%`,
      icon: '🛒',
      color: 'warning',
      trend: 'up'
    }
  ];

  return (
    <div className="stats-grid">
      {stats.map((stat, index) => (
        <div 
          key={stat.title} 
          className={`stat-card ${stat.color}`}
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <div className="stat-header">
            <div className="stat-icon">{stat.icon}</div>
            <div className={`stat-trend ${stat.trend}`}>
              {stat.trend === 'up' ? '↗️' : '↘️'}
            </div>
          </div>
          
          <div className="stat-content">
            <h3 className="stat-value">{stat.value}</h3>
            <p className="stat-title">{stat.title}</p>
          </div>
          
          <div className="stat-footer">
            <span className={`stat-change ${stat.trend}`}>
              {stat.change}
            </span>
            <span className="stat-period">vs last period</span>
          </div>
          
          <div className="stat-chart">
            <div className="mini-chart">
              {[...Array(7)].map((_, i) => (
                <div 
                  key={i} 
                  className="chart-bar"
                  style={{ 
                    height: `${Math.random() * 100}%`,
                    animationDelay: `${i * 0.1}s`
                  }}
                ></div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default StatsCards;