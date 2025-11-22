import React, { useState, useMemo } from 'react';
import { useDashboard } from '../context/DashboardContext';
import './DataTable.css';

function DataTable() {
  const { data, searchTerm, currentPage, itemsPerPage, setPage } = useDashboard();
  const [sortField, setSortField] = useState('timestamp');
  const [sortDirection, setSortDirection] = useState('desc');

  const userActivity = data.userActivity || [];

  // Filter and sort data
  const filteredData = useMemo(() => {
    let filtered = userActivity.filter(item =>
      item.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.activity.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Sort data
    filtered.sort((a, b) => {
      let aValue = a[sortField];
      let bValue = b[sortField];

      if (sortField === 'timestamp') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      }

      if (sortDirection === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  }, [userActivity, searchTerm, sortField, sortDirection]);

  // Pagination
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const getSortIcon = (field) => {
    if (sortField !== field) return '↕️';
    return sortDirection === 'asc' ? '↑' : '↓';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'success': return 'success';
      case 'warning': return 'warning';
      case 'error': return 'error';
      default: return 'default';
    }
  };

  return (
    <div className="data-table-container">
      <div className="table-header">
        <h3 className="table-title">Recent User Activity</h3>
        <div className="table-info">
          <span className="total-records">
            {filteredData.length} records
          </span>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th onClick={() => handleSort('user')} className="sortable">
                User {getSortIcon('user')}
              </th>
              <th onClick={() => handleSort('activity')} className="sortable">
                Activity {getSortIcon('activity')}
              </th>
              <th onClick={() => handleSort('timestamp')} className="sortable">
                Timestamp {getSortIcon('timestamp')}
              </th>
              <th onClick={() => handleSort('status')} className="sortable">
                Status {getSortIcon('status')}
              </th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((item, index) => (
              <tr key={item.id} className="table-row" style={{ animationDelay: `${index * 0.1}s` }}>
                <td className="user-cell">
                  <div className="user-info">
                    <div className="user-avatar">
                      {item.user.charAt(item.user.length - 1)}
                    </div>
                    <span className="user-name">{item.user}</span>
                  </div>
                </td>
                <td className="activity-cell">
                  <div className="activity-info">
                    <span className="activity-text">{item.activity}</span>
                  </div>
                </td>
                <td className="timestamp-cell">
                  <span className="timestamp">{item.timestamp}</span>
                </td>
                <td className="status-cell">
                  <span className={`status-badge ${getStatusColor(item.status)}`}>
                    {item.status}
                  </span>
                </td>
                <td className="actions-cell">
                  <div className="action-buttons">
                    <button className="action-btn view" title="View Details">
                      👁️
                    </button>
                    <button className="action-btn edit" title="Edit">
                      ✏️
                    </button>
                    <button className="action-btn delete" title="Delete">
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button
            className="pagination-btn"
            onClick={() => setPage(currentPage - 1)}
            disabled={currentPage === 1}
          >
            ← Previous
          </button>
          
          <div className="pagination-numbers">
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i + 1}
                className={`pagination-number ${currentPage === i + 1 ? 'active' : ''}`}
                onClick={() => setPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}
          </div>
          
          <button
            className="pagination-btn"
            onClick={() => setPage(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}

export default DataTable;