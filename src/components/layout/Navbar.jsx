import { Link } from 'react-router-dom';
import { Sparkles, LayoutDashboard } from 'lucide-react';
import '../../styles/Navbar.css';

export default function Navbar() {
    return (
        <nav className="navbar">
            <div className="container nav-content">
                <Link to="/" className="brand">
                    <Sparkles className="brand-icon" />
                    <span>LinguaFlow</span>
                </Link>

                <div className="nav-links">
                    <Link to="/dashboard" className="nav-item">
                        <LayoutDashboard size={20} />
                        <span>Dashboard</span>
                    </Link>
                    <Link to="/login" className="btn btn-primary">
                        Get Started
                    </Link>
                </div>
            </div>
        </nav>
    );
}
