import React from 'react';
import Header from './Header';
import StatsCards from './StatsCards';
import Charts from './Charts';
import DataTable from './DataTable';
import Sidebar from './Sidebar';
import './Dashboard.css';

function Dashboard({ darkMode, toggleDarkMode }) {
  return (
    <div className="dashboard">
      <Sidebar />
      <div className="dashboard-main">
        <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        <div className="dashboard-content">
          <StatsCards />
          <Charts />
          <DataTable />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;