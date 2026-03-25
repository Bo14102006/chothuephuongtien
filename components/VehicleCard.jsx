import React, { useState } from 'react';
import { bookingAPI } from '../services/api';

const VehicleCard = ({ vehicle, currentBooking, onBooking, onReturn, onReportIncident }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleBooking = async () => {
    const customerName = prompt('Nhập tên khách hàng:');
    if (!customerName) return;
    
    const customerPhone = prompt('Nhập số điện thoại:');
    if (!customerPhone) return;
    
    const startDate = prompt('Nhập ngày bắt đầu thuê (YYYY-MM-DD):', new Date().toISOString().split('T')[0]);
    if (!startDate) return;
    
    const endDate = prompt('Nhập ngày kết thúc thuê (YYYY-MM-DD):');
    if (!endDate) return;
    
    const days = Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24));
    const totalPrice = days * vehicle.pricePerDay;
    
    const confirm = window.confirm(
      `Xác nhận thuê xe:\n` +
      `Xe: ${vehicle.name}\n` +
      `Khách: ${customerName}\n` +
      `Ngày thuê: ${startDate}\n` +
      `Ngày trả: ${endDate}\n` +
      `Số ngày: ${days}\n` +
      `Tổng tiền: ${totalPrice.toLocaleString()} VNĐ\n` +
      `Tiền cọc: ${vehicle.mortgage.toLocaleString()} VNĐ`
    );
    
    if (!confirm) return;
    
    try {
      setIsProcessing(true);
      await bookingAPI.create({
        vehicleId: vehicle.id,
        customerName,
        customerPhone,
        startAt: startDate,
        endAt: endDate,
        totalPrice: totalPrice
      });
      alert('Đặt xe thành công!');
      if (onBooking) onBooking();
    } catch (error) {
      alert('Có lỗi xảy ra');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReturn = async () => {
    if (!window.confirm(`Xác nhận khách hàng đã trả xe ${vehicle.name}?`)) return;
    
    try {
      setIsProcessing(true);
      await bookingAPI.return(currentBooking?.id);
      alert('Nhận xe trả thành công!');
      if (onReturn) onReturn();
    } catch (error) {
      alert('Có lỗi xảy ra');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReportIncident = () => {
    if (onReportIncident) onReportIncident(vehicle, currentBooking);
  };

  const getFeatureIcon = (feature) => {
    const icons = {
      hasGpsNavigation: '📍',
      hasRearCamera: '📹',
      hasBluetooth: '🎵',
      hasAirbags: '💨',
      hasCamera360: '🔄',
      hasSunroof: '☀️',
      hasUsbPort: '🔌'
    };
    return icons[feature];
  };

  return (
    <div className="vehicle-card">
      <img src={vehicle.thumbnailUrl} alt={vehicle.name} className="vehicle-image" />
      <div className="vehicle-info">
        <h3>{vehicle.name}</h3>
        <div className="vehicle-specs">
          <span>🚗 {vehicle.seats} chỗ</span>
          <span>⚙️ {vehicle.transmission === 'automatic' ? 'Tự động' : 'Số sàn'}</span>
          <span>⛽ {vehicle.fuelConsumption}L/100km</span>
        </div>
        <div className="price">{vehicle.pricePerDay.toLocaleString()} VNĐ/ngày</div>
        <div className="mortgage">💰 Cọc: {vehicle.mortgage.toLocaleString()} VNĐ</div>
        
        <div className="vehicle-features">
          {Object.entries(vehicle.features || {}).map(([key, value]) => 
            value && <span key={key} title={key}>{getFeatureIcon(key)}</span>
          )}
        </div>
        
        <div className="vehicle-address">
          📍 {vehicle.address?.province} - {vehicle.address?.district}
        </div>
        
        <div className="vehicle-actions">
          {vehicle.status === 'available' ? (
            <button onClick={handleBooking} disabled={isProcessing} className="btn-booking">
              {isProcessing ? 'Đang xử lý...' : '📝 Đặt xe'}
            </button>
          ) : vehicle.status === 'rented' && currentBooking ? (
            <>
              <button onClick={handleReturn} disabled={isProcessing} className="btn-return">
                {isProcessing ? 'Đang xử lý...' : '🔄 Nhận xe trả'}
              </button>
              <button onClick={handleReportIncident} className="btn-incident">
                ⚠️ Báo cáo sự cố
              </button>
            </>
          ) : (
            <button disabled className="btn-disabled">
              🚗 Đang cho thuê
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default VehicleCard;