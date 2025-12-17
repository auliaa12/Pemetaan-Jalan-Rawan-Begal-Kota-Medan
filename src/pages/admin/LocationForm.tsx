import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import { LatLng } from 'leaflet';
import { addLocation, updateLocation, getLocationById } from '../../services/dataService';
import { RiskLevel } from '../../types';
import AdminLayout from '../../layouts/AdminLayout';
import 'leaflet/dist/leaflet.css';
import '../../styles/LocationForm.css';

// Fix Leaflet default marker icon issue in React
import L from 'leaflet';
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
    iconUrl: markerIcon,
    iconRetinaUrl: markerIcon2x,
    shadowUrl: markerShadow,
});

// Component to handle map clicks
function LocationMarker({ position, setPosition }: {
    position: LatLng | null;
    setPosition: (pos: LatLng) => void
}) {
    useMapEvents({
        click(e) {
            setPosition(e.latlng);
        },
    });

    return position ? <Marker position={position} /> : null;
}

export default function LocationForm() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const isEditMode = Boolean(id);

    const [formData, setFormData] = useState({
        streetName: '',
        district: '',
        riskLevel: RiskLevel.MEDIUM,
        description: '',
        latitude: 3.5952,
        longitude: 98.6722
    });

    const [markerPosition, setMarkerPosition] = useState<LatLng | null>(null);

    useEffect(() => {
        if (isEditMode && id) {
            const location = getLocationById(id);
            if (location) {
                setFormData({
                    streetName: location.streetName,
                    district: location.district,
                    riskLevel: location.riskLevel,
                    description: location.description,
                    latitude: location.latitude,
                    longitude: location.longitude
                });
                setMarkerPosition(new LatLng(location.latitude, location.longitude));
            }
        } else {
            // Default position for Medan
            setMarkerPosition(new LatLng(3.5952, 98.6722));
        }
    }, [id, isEditMode]);

    const handleMarkerPosition = (latlng: LatLng) => {
        setMarkerPosition(latlng);
        setFormData(prev => ({
            ...prev,
            latitude: latlng.lat,
            longitude: latlng.lng
        }));
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        if (isEditMode && id) {
            updateLocation(id, formData);
        } else {
            addLocation(formData);
        }

        navigate('/admin/dashboard');
    };

    return (
        <AdminLayout>
            <div className="form-container">
                <div className="form-header">
                    <h1>{isEditMode ? '✏️ Edit Lokasi' : '➕ Tambah Lokasi Baru'}</h1>
                    <button onClick={() => navigate('/admin/dashboard')} className="btn-back">
                        ← Kembali
                    </button>
                </div>

                <div className="form-content">
                    <form onSubmit={handleSubmit} className="location-form">
                        <div className="form-section">
                            <h3>Informasi Lokasi</h3>

                            <div className="form-group">
                                <label htmlFor="streetName">Nama Jalan *</label>
                                <input
                                    type="text"
                                    id="streetName"
                                    value={formData.streetName}
                                    onChange={(e) => setFormData({ ...formData, streetName: e.target.value })}
                                    placeholder="Contoh: Jl. Gatot Subroto"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="district">Kecamatan *</label>
                                <input
                                    type="text"
                                    id="district"
                                    value={formData.district}
                                    onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                                    placeholder="Contoh: Medan Petisah"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="riskLevel">Tingkat Kerawanan *</label>
                                <select
                                    id="riskLevel"
                                    value={formData.riskLevel}
                                    onChange={(e) => setFormData({ ...formData, riskLevel: e.target.value as RiskLevel })}
                                    required
                                >
                                    <option value={RiskLevel.LOW}>🟢 Rendah</option>
                                    <option value={RiskLevel.MEDIUM}>🟡 Sedang</option>
                                    <option value={RiskLevel.HIGH}>🔴 Tinggi</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="description">Deskripsi *</label>
                                <textarea
                                    id="description"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    placeholder="Jelaskan kondisi dan informasi penting tentang lokasi ini..."
                                    rows={4}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-section">
                            <h3>Koordinat (Klik peta untuk memilih lokasi)</h3>

                            <div className="coordinates-display">
                                <div className="coord-item">
                                    <label>Latitude:</label>
                                    <span>{formData.latitude.toFixed(6)}</span>
                                </div>
                                <div className="coord-item">
                                    <label>Longitude:</label>
                                    <span>{formData.longitude.toFixed(6)}</span>
                                </div>
                            </div>

                            <div className="map-preview">
                                <MapContainer
                                    center={[3.5952, 98.6722]}
                                    zoom={13}
                                    style={{ height: '400px', width: '100%' }}
                                >
                                    <TileLayer
                                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                    />
                                    <LocationMarker
                                        position={markerPosition}
                                        setPosition={handleMarkerPosition}
                                    />
                                </MapContainer>
                            </div>

                            <p className="map-hint">
                                💡 Klik pada peta untuk menentukan koordinat lokasi
                            </p>
                        </div>

                        <div className="form-actions">
                            <button type="submit" className="btn-primary">
                                {isEditMode ? '💾 Simpan Perubahan' : '➕ Tambah Lokasi'}
                            </button>
                            <button
                                type="button"
                                onClick={() => navigate('/admin/dashboard')}
                                className="btn-secondary"
                            >
                                Batal
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </AdminLayout>
    );
}
