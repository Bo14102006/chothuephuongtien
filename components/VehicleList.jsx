import React, { useState, useEffect } from 'react';
import { vehicleAPI, bookingAPI } from '../services/api';
import VehicleCard from './VehicleCard';

const VehicleList = ({ onBooking, onReturn, onReportIncident }) => {
  const [vehicles, setVehicles] = useState([]);
  const [activeBookings, setActiveBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [vehiclesData, bookingsData] = await Promise.all([
        vehicleAPI.getAll(),
        bookingAPI.getActiveBookings()
      ]);
      setVehicles(vehiclesData);
      setActiveBookings(bookingsData);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const getCurrentBooking = (vehicleId) => {
    return activeBookings.find(b => b.vehicleId === vehicleId);
  };

  const handleBooking = async () => {
    await fetchData();
    if (onBooking) onBooking();
  };

  const handleReturn = async () => {
    await fetchData();
    if (onReturn) onReturn();
  };

  const filteredVehicles = vehicles.filter(vehicle => {
    return vehicle.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
           vehicle.address?.province?.toLowerCase().includes(searchTerm.toLowerCase());
  });

  if (loading) return <div className="loading">Đang tải danh sách xe...</div>;

  return (
    <div className="vehicle-list">
      <div className="search-bar">
        <input
          type="text"
          placeholder="🔍 Tìm kiếm theo tên xe hoặc tỉnh thành..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>
      
      <div className="stats">
        <div className="stat-card">
          <div className="stat-value">{vehicles.filter(v => v.status === 'available').length}</div>
          <div className="stat-label">Xe có sẵn</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{vehicles.filter(v => v.status === 'rented').length}</div>
          <div className="stat-label">Xe đang cho thuê</div>
        </div>
      </div>
      
      {filteredVehicles.length === 0 ? (
        <div className="no-data">Không tìm thấy xe nào</div>
      ) : (
        <div className="vehicles-grid">
          {filteredVehicles.map(vehicle => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              currentBooking={getCurrentBooking(vehicle.id)}
              onBooking={handleBooking}
              onReturn={handleReturn}
              onReportIncident={onReportIncident}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default VehicleList;