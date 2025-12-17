import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getLocations, deleteLocation, getStatistics } from '../../services/dataService';
import type { CrimeLocation } from '../../types';
import AdminLayout from '../../layouts/AdminLayout';
import '../../styles/AdminDashboard.css';

export default function AdminDashboard() {
    const [locations, setLocations] = useState<CrimeLocation[]>([]);
    const [stats, setStats] = useState({ total: 0, byRiskLevel: { high: 0, medium: 0, low: 0 } });
    const navigate = useNavigate();

    useEffect(() => {
        loadData();
    }, []);

    const loadData = () => {
        setLocations(getLocations());
        setStats(getStatistics());
    };

    const handleDelete = (id: string, streetName: string) => {
        if (window.confirm(`Hapus lokasi "${streetName}"?`)) {
            deleteLocation(id);
            loadData();
        }
    };

    const getRiskLevelClass = (riskLevel: string) => {
        switch (riskLevel) {
            case 'Tinggi': return 'risk-high';
            case 'Sedang': return 'risk-medium';
            case 'Rendah': return 'risk-low';
            default: return '';
        }
    };

    const getRiskLevelIcon = (riskLevel: string) => {
        switch (riskLevel) {
            case 'Tinggi': return '🔴';
            case 'Sedang': return '🟡';
            case 'Rendah': return '🟢';
            default: return '';
        }
    };

    return (
        <AdminLayout>
            <div className="admin-content">
                {/* Statistics Cards */}
                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon">📍</div>
                        <div className="stat-info">
                            <div className="stat-value">{stats.total}</div>
                            <div className="stat-label">Total Lokasi</div>
                        </div>
                    </div>

                    <div className="stat-card risk-high-card">
                        <div className="stat-icon">🔴</div>
                        <div className="stat-info">
                            <div className="stat-value">{stats.byRiskLevel.high}</div>
                            <div className="stat-label">Tingkat Tinggi</div>
                        </div>
                    </div>

                    <div className="stat-card risk-medium-card">
                        <div className="stat-icon">🟡</div>
                        <div className="stat-info">
                            <div className="stat-value">{stats.byRiskLevel.medium}</div>
                            <div className="stat-label">Tingkat Sedang</div>
                        </div>
                    </div>

                    <div className="stat-card risk-low-card">
                        <div className="stat-icon">🟢</div>
                        <div className="stat-info">
                            <div className="stat-value">{stats.byRiskLevel.low}</div>
                            <div className="stat-label">Tingkat Rendah</div>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="actions-bar">
                    <button
                        onClick={() => navigate('/admin/add')}
                        className="btn-primary"
                    >
                        ➕ Tambah Lokasi Baru
                    </button>
                    <button
                        onClick={() => navigate('/admin/map')}
                        className="btn-secondary"
                    >
                        🗺️ Lihat Peta
                    </button>
                </div>

                {/* Locations Table */}
                <div className="table-container">
                    <h2>Daftar Lokasi Rawan Begal</h2>

                    {locations.length === 0 ? (
                        <div className="empty-state">
                            <p>Belum ada data lokasi. Tambahkan lokasi pertama Anda!</p>
                        </div>
                    ) : (
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>No</th>
                                    <th>Nama Jalan</th>
                                    <th>Kecamatan</th>
                                    <th>Tingkat Kerawanan</th>
                                    <th>Deskripsi</th>
                                    <th>Koordinat</th>
                                    <th>Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {locations.map((location, index) => (
                                    <tr key={location.id}>
                                        <td>{index + 1}</td>
                                        <td><strong>{location.streetName}</strong></td>
                                        <td>{location.district}</td>
                                        <td>
                                            <span className={`risk-badge ${getRiskLevelClass(location.riskLevel)}`}>
                                                {getRiskLevelIcon(location.riskLevel)} {location.riskLevel}
                                            </span>
                                        </td>
                                        <td className="description-cell">{location.description}</td>
                                        <td className="coord-cell">
                                            {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
                                        </td>
                                        <td className="action-cell">
                                            <button
                                                onClick={() => navigate(`/admin/edit/${location.id}`)}
                                                className="btn-edit"
                                                title="Edit"
                                            >
                                                ✏️
                                            </button>
                                            <button
                                                onClick={() => handleDelete(location.id, location.streetName)}
                                                className="btn-delete"
                                                title="Hapus"
                                            >
                                                🗑️
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}
