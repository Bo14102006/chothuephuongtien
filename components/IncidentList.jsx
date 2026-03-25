import React, { useState } from 'react';

const IncidentList = ({ incidents, onResolve, onRefresh }) => {
  const [resolvingId, setResolvingId] = useState(null);

  const getIncidentTypeInfo = (type) => {
    const types = {
      accident: { icon: '🚗', label: 'Tai nạn', color: '#e74c3c' },
      damage: { icon: '🔧', label: 'Hư hỏng', color: '#f39c12' },
      traffic_violation: { icon: '📜', label: 'Vi phạm', color: '#3498db' },
      other: { icon: '📝', label: 'Khác', color: '#95a5a6' }
    };
    return types[type] || types.other;
  };

  const handleResolve = async (incident) => {
    const note = prompt('Nhập ghi chú xử lý:', '');
    if (note === null) return;
    
    const resolvedBy = prompt('Người xử lý:', 'Admin');
    if (!resolvedBy) return;
    
    setResolvingId(incident.id);
    await onResolve(incident.id, note, resolvedBy);
    setResolvingId(null);
  };

  if (incidents.length === 0) {
    return <div className="no-data">📭 Không có báo cáo sự cố nào</div>;
  }

  return (
    <div className="incident-list">
      {incidents.map(incident => {
        const typeInfo = getIncidentTypeInfo(incident.incidentType);
        return (
          <div key={incident.id} className="incident-card">
            <div className="incident-header">
              <h3>
                <span style={{ color: typeInfo.color }}>{typeInfo.icon}</span>
                {' '}{incident.title}
              </h3>
              <span className={`incident-status ${incident.status}`}>
                {incident.status === 'pending' ? '⏳ Chờ xử lý' : '✅ Đã xử lý'}
              </span>
            </div>
            
            <div className="incident-details">
              <p><strong>Xe:</strong> {incident.vehicle?.name || `ID: ${incident.vehicleId}`}</p>
              <p><strong>Loại:</strong> {typeInfo.label}</p>
              <p><strong>Địa điểm:</strong> {incident.location}</p>
              <p><strong>Ngày xảy ra:</strong> {incident.date}</p>
              <p><strong>Người báo cáo:</strong> {incident.reportedBy}</p>
              <p><strong>Ngày báo cáo:</strong> {new Date(incident.reportedAt).toLocaleString()}</p>
              <p><strong>Mô tả:</strong> {incident.description}</p>
              
              {incident.status === 'resolved' && (
                <>
                  <p><strong>Người xử lý:</strong> {incident.resolvedBy}</p>
                  <p><strong>Ngày xử lý:</strong> {new Date(incident.resolvedAt).toLocaleString()}</p>
                  <p><strong>Ghi chú:</strong> {incident.resolutionNote}</p>
                </>
              )}
            </div>

            {incident.status === 'pending' && (
              <button 
                onClick={() => handleResolve(incident)}
                disabled={resolvingId === incident.id}
                className="btn-resolve"
              >
                {resolvingId === incident.id ? 'Đang xử lý...' : '✅ Xác nhận đã xử lý'}
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default IncidentList;