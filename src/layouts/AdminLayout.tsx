import { ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { logout, getCurrentUser } from '../services/authService';
import '../styles/Admin.css';

interface AdminLayoutProps {
    children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
    const navigate = useNavigate();
    const currentUser = getCurrentUser();

    const handleLogout = () => {
        logout();
        navigate('/admin/login');
    };

    return (
        <div className="admin-layout">
            <nav className="admin-navbar">
                <div className="admin-navbar-content">
                    <div className="admin-brand">
                        <span className="admin-icon">🛡️</span>
                        <h1>Admin Panel</h1>
                    </div>

                    <div className="admin-nav-links">
                        <Link to="/admin/dashboard" className="admin-nav-link">
                            📊 Dashboard
                        </Link>
                        <Link to="/admin/map" className="admin-nav-link">
                            🗺️ Peta
                        </Link>
                        <Link to="/admin/add" className="admin-nav-link">
                            ➕ Tambah Lokasi
                        </Link>
                    </div>

                    <div className="admin-user-section">
                        <span className="admin-user-name">👤 {currentUser}</span>
                        <button onClick={handleLogout} className="btn-logout">
                            Keluar
                        </button>
                    </div>
                </div>
            </nav>

            <main className="admin-content">
                {children}
            </main>
        </div>
    );
}
