import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { getLocations, getStatistics } from '../../services/dataService';
import type { CrimeLocation } from '../../types';
import { RiskLevel } from '../../types';
import AdminLayout from '../../layouts/AdminLayout';
import 'leaflet/dist/leaflet.css';
import '../../styles/Admin.css';

// Fix Leaflet default marker icon
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
    iconUrl: markerIcon,
    iconRetinaUrl: markerIcon2x,
    shadowUrl: markerShadow,
});

// Custom marker icons
const createCustomIcon = (riskLevel: RiskLevel) => {
    let color = '#10b981';
    if (riskLevel === RiskLevel.MEDIUM) color = '#f59e0b';
    if (riskLevel === RiskLevel.HIGH) color = '#ef4444';

    const svgIcon = `
    <svg width="32" height="42" viewBox="0 0 32 42" xmlns="http://www.w3.org/2000/svg">
      <path fill="${color}" stroke="#ffffff" stroke-width="2" 
        d="M16 0C10.48 0 6 4.48 6 10c0 8.25 10 22 10 22s10-13.75 10-22c0-5.52-4.48-10-10-10z"/>
      <circle cx="16" cy="10" r="4" fill="#ffffff"/>
    </svg>
  `;

    return L.divIcon({
        html: svgIcon,
        className: 'custom-marker',
        iconSize: [32, 42],
        iconAnchor: [16, 42],
        popupAnchor: [0, -42]
    });
};

export default function AdminMapView() {
    const [locations, setLocations] = useState<CrimeLocation[]>([]);
    const [stats, setStats] = useState({
        total: 0,
        byRiskLevel: { high: 0, medium: 0, low: 0 }
    });

    useEffect(() => {
        const data = getLocations();
        setLocations(data);
        setStats(getStatistics());
    }, []);

    const getRiskLevelIcon = (riskLevel: RiskLevel) => {
        switch (riskLevel) {
            case RiskLevel.HIGH: return '🔴';
            case RiskLevel.MEDIUM: return '🟡';
            case RiskLevel.LOW: return '🟢';
        }
    };

    return (
        <AdminLayout>
            <div className="admin-map-container">
                <div className="admin-map-header">
                    <h2>🗺️ Peta Monitoring Lokasi Rawan Begal</h2>

                    <div className="admin-map-stats">
                        <div className="admin-stat-item">
                            <span className="admin-stat-value">{stats.total}</span>
                            <span className="admin-stat-label">Total Lokasi</span>
                        </div>
                        <div className="admin-stat-item">
                            <span className="admin-stat-value" style={{ color: '#ef4444' }}>{stats.byRiskLevel.high}</span>
                            <span className="admin-stat-label">🔴 Tinggi</span>
                        </div>
                        <div className="admin-stat-item">
                            <span className="admin-stat-value" style={{ color: '#f59e0b' }}>{stats.byRiskLevel.medium}</span>
                            <span className="admin-stat-label">🟡 Sedang</span>
                        </div>
                        <div className="admin-stat-item">
                            <span className="admin-stat-value" style={{ color: '#10b981' }}>{stats.byRiskLevel.low}</span>
                            <span className="admin-stat-label">🟢 Rendah</span>
                        </div>
                    </div>
                </div>

                <div className="admin-map-wrapper">
                    <MapContainer
                        center={[3.5952, 98.6722]}
                        zoom={13}
                        style={{ height: '100%', width: '100%' }}
                        scrollWheelZoom={true}
                    >
                        <TileLayer
                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />

                        {locations.map(location => (
                            <Marker
                                key={location.id}
                                position={[location.latitude, location.longitude]}
                                icon={createCustomIcon(location.riskLevel)}
                            >
                                <Popup maxWidth={300}>
                                    <div className="popup-content">
                                        <h3>{location.streetName}</h3>
                                        <div className="popup-detail">
                                            <strong>📍 Kecamatan:</strong> {location.district}
                                        </div>
                                        <div className="popup-detail">
                                            <strong>⚠️ Tingkat Kerawanan:</strong>{' '}
                                            <span className={`risk-level-${location.riskLevel.toLowerCase()}`}>
                                                {getRiskLevelIcon(location.riskLevel)} {location.riskLevel}
                                            </span>
                                        </div>
                                        <div className="popup-detail">
                                            <strong>📝 Deskripsi:</strong>
                                            <p>{location.description}</p>
                                        </div>
                                        <div className="popup-detail">
                                            <small>Koordinat: {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}</small>
                                        </div>
                                    </div>
                                </Popup>
                            </Marker>
                        ))}
                    </MapContainer>
                </div>
            </div>
        </AdminLayout>
    );
}
