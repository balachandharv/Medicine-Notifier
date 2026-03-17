import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft, FiSearch, FiMapPin, FiNavigation, FiPhone, FiPlusSquare, FiActivity, FiShoppingCart } from 'react-icons/fi';
import './Pharmacy.css';

// Mock pharmacy data
const PHARMACIES = [
  {
    id: 1,
    name: 'Apollo Pharmacy',
    image: <FiPlusSquare color="#2563EB" size={28} />,
    address: '12 Health Avenue, Downtown',
    distance: '0.8 km',
    isOpen: true,
    phone: '+91 9876543210',
    lat: 12.9716,
    lng: 77.5946,
  },
  {
    id: 2,
    name: 'MediPlus Store',
    image: <FiActivity color="#10B981" size={28} />,
    address: '45 Care Street, Westside',
    distance: '1.2 km',
    isOpen: true,
    phone: '+91 9876543211',
    lat: 12.9750,
    lng: 77.5900,
  },
  {
    id: 3,
    name: 'City Care Pharmacy',
    image: <FiShoppingCart color="#F59E0B" size={28} />,
    address: '77 Wellness Road, East Medical District',
    distance: '2.5 km',
    isOpen: false,
    phone: '+91 9876543212',
    lat: 12.9800,
    lng: 77.6000,
  },
  {
    id: 4,
    name: 'LifeLine Medicines',
    image: <FiPlusSquare color="#8B5CF6" size={28} />,
    address: '88 Recovery Lane, Northside',
    distance: '3.1 km',
    isOpen: true,
    phone: '+91 9876543213',
    lat: 12.9650,
    lng: 77.5850,
  },
];

export default function Pharmacy() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPharmacies = PHARMACIES.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pharmacy-page" id="pharmacy-page">
      {/* Header */}
      <div className="page-header" style={{ position: 'sticky', top: 0, zIndex: 20 }}>
        <button className="back-btn" onClick={() => navigate(-1)} id="pharmacy-back">
          <FiArrowLeft />
        </button>
        <h1 className="page-header-title">Find Pharmacy</h1>
      </div>

      {/* Map visualization placeholder (simulating Google Maps API) */}
      <div className="map-container">
        <div className="map-placeholder">
          <FiMapPin className="map-icon" />
          <p className="map-text">
            Google Maps API Integration
            <br />
            <span style={{ fontSize: 11, fontWeight: 400, marginTop: 4, display: 'block' }}>
              Showing pharmacies near your location
            </span>
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="search-container">
        <div className="search-box">
          <FiSearch className="search-icon" />
          <input
            className="search-input"
            type="text"
            placeholder="Search nearby pharmacies or medicines..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            id="pharmacy-search"
          />
        </div>
      </div>

      {/* List */}
      <div className="pharmacy-list">
        <h2 className="section-title">Nearby Stores</h2>

        {filteredPharmacies.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: '#94A3B8' }}>
            No pharmacies found matching "{searchQuery}"
          </div>
        ) : (
          filteredPharmacies.map((pharmacy) => (
            <div className="pharmacy-card" key={pharmacy.id}>
              <div className="pharmacy-image">{pharmacy.image}</div>

              <div className="pharmacy-info">
                <div className="pharmacy-name">{pharmacy.name}</div>
                <div className="pharmacy-address">
                  <FiMapPin style={{ flexShrink: 0, marginTop: 2 }} />
                  {pharmacy.address}
                </div>

                <div className="pharmacy-meta">
                  <div className={`pharmacy-status ${pharmacy.isOpen ? 'open' : 'closed'}`}>
                    {pharmacy.isOpen ? 'Open Now' : 'Closed'}
                  </div>
                  <div className="pharmacy-distance">{pharmacy.distance}</div>
                </div>

                <div className="pharmacy-actions">
                  <button className="action-button action-directions">
                    <FiNavigation /> Directions
                  </button>
                  <button className="action-button action-call">
                    <FiPhone /> Call Store
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
