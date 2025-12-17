import { Link, useLocation } from 'react-router-dom';
import { isAuthenticated } from '../services/authService';
import '../styles/Navbar.css';

export default function Navbar() {
    const location = useLocation();
    const authenticated = isAuthenticated();

    const isActive = (path: string) => {
        return location.pathname === path ? 'active' : '';
    };

    return (
        <nav className="navbar">
            <div className="navbar-content">
                <Link to="/" className="navbar-brand">
                    <span className="brand-icon">🗺️</span>
                    <span className="brand-text">Pemetaan Begal Medan</span>
                </Link>

                <div className="navbar-links">
                    <Link to="/" className={`nav-link ${isActive('/')}`}>
                        🗺️ Peta
                    </Link>
                    <Link to="/edukasi" className={`nav-link ${isActive('/edukasi')}`}>
                        📚 Edukasi
                    </Link>
                    <Link to="/kontak" className={`nav-link ${isActive('/kontak')}`}>
                        📞 Kontak
                    </Link>
                </div>

                <div className="navbar-admin">
                    {authenticated ? (
                        <Link to="/admin/dashboard" className="btn-admin">
                            Dashboard Admin
                        </Link>
                    ) : (
                        <Link to="/admin/login" className="btn-admin">
                            Login Admin
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}
