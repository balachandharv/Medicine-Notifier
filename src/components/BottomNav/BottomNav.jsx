import { useNavigate, useLocation } from 'react-router-dom';
import { FiHome, FiClock, FiBarChart2, FiUser, FiPlus } from 'react-icons/fi';
import './BottomNav.css';

const navItems = [
  { path: '/dashboard', icon: FiHome, label: 'Home' },
  { path: '/history', icon: FiClock, label: 'History' },
  { path: '/add', icon: null, label: 'Add', isCenter: true },
  { path: '/reports', icon: FiBarChart2, label: 'Reports' },
  { path: '/profile', icon: FiUser, label: 'Profile' },
];

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className="bottom-nav" id="bottom-navigation">
      {navItems.map((item) => {
        if (item.isCenter) {
          return (
            <div
              key={item.path}
              className="nav-add-btn"
              onClick={() => navigate(item.path)}
              id="nav-add-medicine"
              role="button"
              aria-label="Add Medicine"
            >
              <FiPlus className="nav-add-icon" />
            </div>
          );
        }

        const isActive = location.pathname === item.path;
        const Icon = item.icon;

        return (
          <div
            key={item.path}
            className={`nav-item ${isActive ? 'active' : ''}`}
            onClick={() => navigate(item.path)}
            id={`nav-${item.label.toLowerCase()}`}
            role="button"
            aria-label={item.label}
          >
            <div className="nav-icon-wrapper">
              <Icon className="nav-icon" />
            </div>
            <span className="nav-label">{item.label}</span>
          </div>
        );
      })}
    </nav>
  );
}
