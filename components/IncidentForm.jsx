import React, { useState } from 'react';
import { incidentAPI } from '../services/api';

const IncidentForm = ({ vehicle, booking, onSuccess, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    incidentType: 'accident',
    location: '',
    date: new Date().toISOString().split('T')[0],
    reportedBy: '',
    bookingId: booking?.id,
    vehicleId: vehicle.id
  });
  
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const incidentTypes = [
    { value: 'accident', label: '🚗 Tai nạn giao thông', description: 'Va chạm, đâm xe...' },
    { value: 'damage', label: '🔧 Hư hỏng phương tiện', description: 'Xe bị hỏng hóc, không hoạt động' },
    { value: 'traffic_violation', label: '📜 Vi phạm giao thông', description: 'Vi phạm luật giao thông' },
    { value: 'other', label: '📝 Khác', description: 'Sự cố khác' }
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Vui lòng nhập tiêu đề sự cố';
    if (!formData.description.trim()) newErrors.description = 'Vui lòng mô tả chi tiết sự cố';
    if (!formData.location.trim()) newErrors.location = 'Vui lòng nhập địa điểm xảy ra sự cố';
    if (!formData.reportedBy.trim()) newErrors.reportedBy = 'Vui lòng nhập tên người báo cáo';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    
    try {
      setLoading(true);
      await incidentAPI.create(formData);
      alert('Báo cáo sự cố đã được ghi nhận!');
      if (onSuccess) onSuccess();
    } catch (error) {
      alert('Có lỗi xảy ra, vui lòng thử lại');
    } finally {
      setLoading(false);
    }
  };

  const selectedType = incidentTypes.find(t => t.value === formData.incidentType);

  return (
    <div className="modal-overlay">
      <form onSubmit={handleSubmit} className="incident-form">
        <h2>⚠️ Báo cáo sự cố giao thông</h2>
        
        <div className="booking-info">
          <p><strong>Xe:</strong> {vehicle.name}</p>
          <p><strong>Khách thuê:</strong> {booking?.customerName || 'N/A'}</p>
          <p><strong>Thời gian thuê:</strong> {booking?.startAt} đến {booking?.endAt}</p>
        </div>

        <div className="form-group">
          <label>Tiêu đề sự cố *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="VD: Va chạm tại ngã tư, Mất phụ tùng..."
          />
          {errors.title && <span className="error-message">{errors.title}</span>}
        </div>

        <div className="form-group">
          <label>Loại sự cố *</label>
          <select name="incidentType" value={formData.incidentType} onChange={handleChange}>
            {incidentTypes.map(type => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
          {selectedType && (
            <small className="help-text">{selectedType.description}</small>
          )}
        </div>

        <div className="form-group">
          <label>Địa điểm xảy ra *</label>
          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            placeholder="Nhập địa chỉ cụ thể"
          />
          {errors.location && <span className="error-message">{errors.location}</span>}
        </div>

        <div className="form-group">
          <label>Mô tả chi tiết *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
            placeholder="Mô tả chi tiết về sự cố, thiệt hại, nguyên nhân..."
          />
          {errors.description && <span className="error-message">{errors.description}</span>}
        </div>

        <div className="form-group">
          <label>Người báo cáo *</label>
          <input
            type="text"
            name="reportedBy"
            value={formData.reportedBy}
            onChange={handleChange}
            placeholder="Họ và tên người báo cáo"
          />
          {errors.reportedBy && <span className="error-message">{errors.reportedBy}</span>}
        </div>

        <div className="form-group">
          <label>Ngày xảy ra</label>
          <input type="date" name="date" value={formData.date} onChange={handleChange} />
        </div>

        <div className="form-actions">
          <button type="button" onClick={onCancel} className="btn-cancel">
            Hủy
          </button>
          <button type="submit" disabled={loading} className="btn-submit">
            {loading ? 'Đang gửi...' : 'Gửi báo cáo sự cố'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default IncidentForm;