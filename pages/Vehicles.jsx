import React, { useState } from 'react';
import VehicleList from '../components/VehicleList';
import IncidentForm from '../components/IncidentForm';

const Vehicles = () => {
  const [showIncidentForm, setShowIncidentForm] = useState(false);
  const [selectedData, setSelectedData] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleReportIncident = (vehicle, booking) => {
    setSelectedData({ vehicle, booking });
    setShowIncidentForm(true);
  };

  const handleBooking = () => {
    setRefreshKey(prev => prev + 1);
  };

  const handleReturn = () => {
    setRefreshKey(prev => prev + 1);
  };

  const handleIncidentSuccess = () => {
    setShowIncidentForm(false);
    setSelectedData(null);
    setRefreshKey(prev => prev + 1);
    alert('Báo cáo sự cố đã được ghi nhận!');
  };

  return (
    <div className="vehicles-page">
      <div className="page-header">
        <h1>🚗 Danh sách phương tiện cho thuê</h1>
        <p>Chọn xe để thuê hoặc báo cáo sự cố khi xe đang được thuê</p>
      </div>

      <VehicleList 
        key={refreshKey}
        onBooking={handleBooking}
        onReturn={handleReturn}
        onReportIncident={handleReportIncident}
      />

      {showIncidentForm && selectedData && (
        <IncidentForm
          vehicle={selectedData.vehicle}
          booking={selectedData.booking}
          onSuccess={handleIncidentSuccess}
          onCancel={() => {
            setShowIncidentForm(false);
            setSelectedData(null);
          }}
        />
      )}
    </div>
  );
};

export default Vehicles;