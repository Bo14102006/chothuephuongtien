// Mock data cho ứng dụng
export const vehicleAPI = {
  getAll: () => {
    return Promise.resolve([
      {
        id: 1,
        name: 'Toyota Vios',
        thumbnailUrl: 'https://via.placeholder.com/300x200?text=Toyota+Vios',
        pricePerDay: 800000,
        seats: 4,
        transmission: 'automatic',
        fuelConsumption: 6.5,
        mortgage: 5000000,
        status: 'available',
        address: { province: 'Hồ Chí Minh', district: 'Quận 1' },
        features: {}
      },
      {
        id: 2,
        name: 'Honda Civic',
        thumbnailUrl: 'https://via.placeholder.com/300x200?text=Honda+Civic',
        pricePerDay: 1200000,
        seats: 4,
        transmission: 'automatic',
        fuelConsumption: 7.2,
        mortgage: 7000000,
        status: 'rented',
        address: { province: 'Hồ Chí Minh', district: 'Quận 3' },
        features: {}
      }
    ]);
  }
};

export const bookingAPI = {
  getActiveBookings: () => Promise.resolve([]),
  create: () => Promise.resolve({ success: true }),
  return: () => Promise.resolve({ success: true })
};

export const incidentAPI = {
  getAll: () => Promise.resolve([]),
  create: () => Promise.resolve({ success: true }),
  resolve: () => Promise.resolve({ success: true }),
  getStats: () => Promise.resolve({ total: 0, pending: 0, resolved: 0 })
};