import React, { useState, useEffect } from 'react';
import { incidentAPI } from '../services/api';
import IncidentList from '../components/IncidentList';

const Incidents = () => {
  const [incidents, setIncidents] = useState([]);
  const [stats, setStats] = useState({ total: 0, pending: 0, resolved: 0 });
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchIncidents();
  }, []);

  const fetchIncidents = async () => {
    try {
      setLoading(true);
      const [incidentsData, statsData] = await Promise.all([
        incidentAPI.getAll(),
        incidentAPI.getStats()
      ]);
      setIncidents(incidentsData);
      setStats(statsData);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleResolveIncident = async (id, resolutionNote, resolvedBy) => {
    try {
      await incidentAPI.resolve(id, resolutionNote, resolvedBy);
      await fetchIncidents();
      alert('Đã xác nhận xử lý sự cố!');
    } catch (error) {
      alert('Có lỗi xảy ra');
    }
  };

  const filteredIncidents = incidents.filter(incident => {
    if (filter === 'all') return true;
    return incident.status === filter;
  });

  return (
    <div className="incidents-page">
      <div className="page-header">
        <h1>⚠️ Quản lý sự cố giao thông</h1>
        <p>Theo dõi và xử lý các sự cố phát sinh trong quá trình thuê xe</p>
      </div>

      <div className="stats-cards">
        <div className="stat-card">
          <div className="stat-value">{stats.total}</div>
          <div className="stat-label">Tổng sự cố</div>
        </div>
        <div className="stat-card pending">
          <div className="stat-value">{stats.pending}</div>
          <div className="stat-label">Chờ xử lý</div>
        </div>
        <div className="stat-card resolved">
          <div className="stat-value">{stats.resolved}</div>
          <div className="stat-label">Đã xử lý</div>
        </div>
      </div>

      <div className="filter-buttons">
        <button 
          onClick={() => setFilter('all')}
          className={filter === 'all' ? 'active' : ''}
        >
          Tất cả ({stats.total})
        </button>
        <button 
          onClick={() => setFilter('pending')}
          className={filter === 'pending' ? 'active' : ''}
        >
          Chờ xử lý ({stats.pending})
        </button>
        <button 
          onClick={() => setFilter('resolved')}
          className={filter === 'resolved' ? 'active' : ''}
        >
          Đã xử lý ({stats.resolved})
        </button>
      </div>

      {loading ? (
        <div className="loading">Đang tải dữ liệu...</div>
      ) : (
        <IncidentList 
          incidents={filteredIncidents}
          onResolve={handleResolveIncident}
          onRefresh={fetchIncidents}
        />
      )}
    </div>
  );
};

export default Incidents;