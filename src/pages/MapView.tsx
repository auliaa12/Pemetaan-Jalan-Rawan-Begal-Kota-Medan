import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { getLocations, getDistricts } from '../services/dataService';
import type { CrimeLocation, FilterState } from '../types';
import { RiskLevel } from '../types';
import MapFilters from '../components/MapFilters';
import MapLegend from '../components/MapLegend';
import FrontendLayout from '../layouts/FrontendLayout';
import 'leaflet/dist/leaflet.css';
import '../styles/MapView.css';

// Fix Leaflet default marker icon issue in React
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
    iconUrl: markerIcon,
    iconRetinaUrl: markerIcon2x,
    shadowUrl: markerShadow,
});

// Custom marker icons based on risk level
const createCustomIcon = (riskLevel: RiskLevel) => {
    let color = '#10b981'; // green
    if (riskLevel === RiskLevel.MEDIUM) color = '#f59e0b'; // yellow
    if (riskLevel === RiskLevel.HIGH) color = '#ef4444'; // red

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

export default function MapView() {
    const [locations, setLocations] = useState<CrimeLocation[]>([]);
    const [filteredLocations, setFilteredLocations] = useState<CrimeLocation[]>([]);
    const [districts, setDistricts] = useState<string[]>([]);
    const [filters, setFilters] = useState<FilterState>({
        district: null,
        riskLevels: [RiskLevel.LOW, RiskLevel.MEDIUM, RiskLevel.HIGH]
    });

    useEffect(() => {
        const data = getLocations();
        setLocations(data);
        setFilteredLocations(data);
        setDistricts(getDistricts());
    }, []);

    useEffect(() => {
        filterLocations();
    }, [filters, locations]);

    const filterLocations = () => {
        let filtered = locations;

        // Filter by district
        if (filters.district) {
            filtered = filtered.filter(loc => loc.district === filters.district);
        }

        // Filter by risk levels
        filtered = filtered.filter(loc => filters.riskLevels.includes(loc.riskLevel));

        setFilteredLocations(filtered);
    };

    const getRiskLevelIcon = (riskLevel: RiskLevel) => {
        switch (riskLevel) {
            case RiskLevel.HIGH: return '🔴';
            case RiskLevel.MEDIUM: return '🟡';
            case RiskLevel.LOW: return '🟢';
        }
    };

    return (
        <FrontendLayout>
            <div className="map-view-content">
                <div className="map-layout">
                    <aside className="sidebar">
                        <div className="sidebar-content">
                            <h2>🗺️ Peta Wilayah Rawan Begal</h2>
                            <p className="subtitle">Kota Medan, Sumatera Utara</p>

                            <div className="location-count">
                                <strong>{filteredLocations.length}</strong> dari <strong>{locations.length}</strong> lokasi ditampilkan
                            </div>

                            <MapFilters
                                filters={filters}
                                setFilters={setFilters}
                                districts={districts}
                            />

                            <MapLegend />

                            {/* Location List */}
                            <div className="location-list">
                                <h3>Daftar Lokasi</h3>
                                {filteredLocations.length === 0 ? (
                                    <p className="no-data">Tidak ada lokasi yang sesuai filter</p>
                                ) : (
                                    <div className="location-items">
                                        {filteredLocations.map(location => (
                                            <div key={location.id} className="location-item">
                                                <div className="location-item-header">
                                                    <span className="risk-icon">{getRiskLevelIcon(location.riskLevel)}</span>
                                                    <strong>{location.streetName}</strong>
                                                </div>
                                                <div className="location-item-details">
                                                    <small>{location.district}</small>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </aside>

                    <main className="map-container">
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

                            {filteredLocations.map(location => (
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
                    </main>
                </div>
            </div>
        </FrontendLayout>
    );
}
