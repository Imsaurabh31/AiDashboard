import React, { useState } from 'react';
import { useDashboard } from '../context/DashboardContext';
import LineChart from './charts/LineChart';
import BarChart from './charts/BarChart';
import PieChart from './charts/PieChart';
import './Charts.css';

function Charts() {
  const { data, loading } = useDashboard();
  const [activeChart, setActiveChart] = useState('line');

  const chartTypes = [
    { id: 'line', label: 'Line Chart', icon: '📈' },
    { id: 'bar', label: 'Bar Chart', icon: '📊' },
    { id: 'pie', label: 'Pie Chart', icon: '🥧' }
  ];

  if (loading) {
    return (
      <div className="charts-section">
        <div className="chart-container loading">
          <div className="loading-shimmer"></div>
        </div>
        <div className="chart-container loading">
          <div className="loading-shimmer"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="charts-section">
      <div className="main-chart">
        <div className="chart-container">
          <div className="chart-header">
            <h3 className="chart-title">Revenue Analytics</h3>
            <div className="chart-controls">
              {chartTypes.map(type => (
                <button
                  key={type.id}
                  className={`chart-btn ${activeChart === type.id ? 'active' : ''}`}
                  onClick={() => setActiveChart(type.id)}
                >
                  <span className="chart-icon">{type.icon}</span>
                  {type.label}
                </button>
              ))}
            </div>
          </div>
          
          <div className="chart-content">
            {activeChart === 'line' && <LineChart data={data.revenue} />}
            {activeChart === 'bar' && <BarChart data={data.sales} />}
            {activeChart === 'pie' && <PieChart data={data.topProducts} />}
          </div>
        </div>
      </div>
      
      <div className="side-charts">
        <div className="chart-container">
          <div className="chart-header">
            <h3 className="chart-title">Traffic Overview</h3>
          </div>
          <div className="traffic-stats">
            {data.traffic?.slice(0, 5).map((item, index) => (
              <div key={index} className="traffic-item">
                <div className="traffic-date">{new Date(item.date).toLocaleDateString()}</div>
                <div className="traffic-metrics">
                  <div className="metric">
                    <span className="metric-label">Visitors</span>
                    <span className="metric-value">{item.visitors?.toLocaleString()}</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Page Views</span>
                    <span className="metric-value">{item.pageViews?.toLocaleString()}</span>
                  </div>
                </div>
                <div className="traffic-bar">
                  <div 
                    className="traffic-progress"
                    style={{ width: `${(item.visitors / 5000) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="chart-container">
          <div className="chart-header">
            <h3 className="chart-title">Top Products</h3>
          </div>
          <div className="products-list">
            {data.topProducts?.slice(0, 5).map((product, index) => (
              <div key={index} className="product-item">
                <div className="product-rank">#{index + 1}</div>
                <div className="product-info">
                  <div className="product-name">{product.name}</div>
                  <div className="product-stats">
                    <span className="product-sales">{product.sales} sales</span>
                    <span className={`product-growth ${product.growth >= 0 ? 'positive' : 'negative'}`}>
                      {product.growth >= 0 ? '+' : ''}{product.growth}%
                    </span>
                  </div>
                </div>
                <div className="product-revenue">${product.revenue?.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Charts;