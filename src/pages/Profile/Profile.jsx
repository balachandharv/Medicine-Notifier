import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import {
  FiArrowLeft,
  FiChevronRight,
  FiBell,
  FiVolume2,
  FiMoon,
  FiShield,
  FiHelpCircle,
  FiInfo,
  FiLogOut,
  FiUser,
  FiMail,
  FiPhone,
  FiStar,
  FiHeart,
} from 'react-icons/fi';
import './Profile.css';

export default function Profile() {
  const { user, setUser, medicines, getAdherenceStats, logout } = useApp();
  const navigate = useNavigate();

  const stats = useMemo(() => getAdherenceStats(30), [getAdherenceStats]);

  const toggleNotifications = () => {
    setUser((prev) => ({
      ...prev,
      notificationsEnabled: !prev.notificationsEnabled,
    }));
  };

  const toggleSound = () => {
    setUser((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  };

  const toggleDarkMode = () => {
    setUser((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="profile-page" id="profile-page">
      {/* Header */}
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate('/dashboard')} id="profile-back">
          <FiArrowLeft />
        </button>
        <h1 className="page-header-title">Profile</h1>
      </div>

      {/* Profile Card */}
      <div className="profile-header-card">
        <div className="profile-avatar-large"><FiUser size={40} color="white" /></div>
        <div className="profile-name-large">{user.name}</div>
        <div className="profile-email">{user.email}</div>

        <div className="profile-stats-row">
          <div className="profile-stat">
            <div className="profile-stat-value">{medicines.length}</div>
            <div className="profile-stat-label">Medicines</div>
          </div>
          <div className="profile-stat">
            <div className="profile-stat-value">{stats.rate}%</div>
            <div className="profile-stat-label">Adherence</div>
          </div>
          <div className="profile-stat">
            <div className="profile-stat-value">{stats.taken}</div>
            <div className="profile-stat-label">Doses Taken</div>
          </div>
        </div>
      </div>

      {/* Personal Info */}
      <div className="settings-section">
        <div className="settings-section-label">Personal Information</div>
        <div className="settings-card">
          <div className="settings-item">
            <div className="settings-icon" style={{ background: '#EFF6FF' }}>
              <FiUser color="#2563EB" />
            </div>
            <div className="settings-info">
              <div className="settings-label">Full Name</div>
              <div className="settings-desc">{user.name}</div>
            </div>
            <FiChevronRight className="settings-arrow" />
          </div>
          <div className="settings-item">
            <div className="settings-icon" style={{ background: '#ECFDF5' }}>
              <FiMail color="#10B981" />
            </div>
            <div className="settings-info">
              <div className="settings-label">Email</div>
              <div className="settings-desc">{user.email}</div>
            </div>
            <FiChevronRight className="settings-arrow" />
          </div>
          <div className="settings-item">
            <div className="settings-icon" style={{ background: '#FEF3C7' }}>
              <FiPhone color="#F59E0B" />
            </div>
            <div className="settings-info">
              <div className="settings-label">Phone</div>
              <div className="settings-desc">{user.phone}</div>
            </div>
            <FiChevronRight className="settings-arrow" />
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="settings-section">
        <div className="settings-section-label">Notifications</div>
        <div className="settings-card">
          <div className="settings-item" onClick={toggleNotifications}>
            <div className="settings-icon" style={{ background: '#EFF6FF' }}>
              <FiBell color="#2563EB" />
            </div>
            <div className="settings-info">
              <div className="settings-label">Push Notifications</div>
              <div className="settings-desc">Receive medicine reminders</div>
            </div>
            <div
              className={`toggle-switch ${user.notificationsEnabled ? 'active' : ''}`}
              id="toggle-notifications"
            />
          </div>
          <div className="settings-item" onClick={toggleSound}>
            <div className="settings-icon" style={{ background: '#F5F3FF' }}>
              <FiVolume2 color="#8B5CF6" />
            </div>
            <div className="settings-info">
              <div className="settings-label">Sound</div>
              <div className="settings-desc">Alert sounds for reminders</div>
            </div>
            <div
              className={`toggle-switch ${user.soundEnabled ? 'active' : ''}`}
              id="toggle-sound"
            />
          </div>
        </div>
      </div>

      {/* Preferences */}
      <div className="settings-section">
        <div className="settings-section-label">Preferences</div>
        <div className="settings-card">
          <div className="settings-item" onClick={toggleDarkMode}>
            <div className="settings-icon" style={{ background: '#F1F5F9' }}>
              <FiMoon color="#475569" />
            </div>
            <div className="settings-info">
              <div className="settings-label">Dark Mode</div>
              <div className="settings-desc">Coming soon</div>
            </div>
            <div
              className={`toggle-switch ${user.darkMode ? 'active' : ''}`}
              id="toggle-darkmode"
            />
          </div>
          <div className="settings-item">
            <div className="settings-icon" style={{ background: '#FEF2F2' }}>
              <FiHeart color="#EF4444" />
            </div>
            <div className="settings-info">
              <div className="settings-label">Health Preferences</div>
              <div className="settings-desc">Allergies, conditions</div>
            </div>
            <FiChevronRight className="settings-arrow" />
          </div>
        </div>
      </div>

      {/* About */}
      <div className="settings-section">
        <div className="settings-section-label">About</div>
        <div className="settings-card">
          <div className="settings-item">
            <div className="settings-icon" style={{ background: '#ECFDF5' }}>
              <FiShield color="#10B981" />
            </div>
            <div className="settings-info">
              <div className="settings-label">Privacy Policy</div>
              <div className="settings-desc">Health data protection</div>
            </div>
            <FiChevronRight className="settings-arrow" />
          </div>
          <div className="settings-item">
            <div className="settings-icon" style={{ background: '#EFF6FF' }}>
              <FiHelpCircle color="#2563EB" />
            </div>
            <div className="settings-info">
              <div className="settings-label">Help & Support</div>
              <div className="settings-desc">FAQs and contact</div>
            </div>
            <FiChevronRight className="settings-arrow" />
          </div>
          <div className="settings-item">
            <div className="settings-icon" style={{ background: '#F5F3FF' }}>
              <FiInfo color="#8B5CF6" />
            </div>
            <div className="settings-info">
              <div className="settings-label">About App</div>
              <div className="settings-desc">Version 1.0.0</div>
            </div>
            <FiChevronRight className="settings-arrow" />
          </div>
          <div className="settings-item">
            <div className="settings-icon" style={{ background: '#FEF3C7' }}>
              <FiStar color="#F59E0B" />
            </div>
            <div className="settings-info">
              <div className="settings-label">Rate this App</div>
              <div className="settings-desc">Share your feedback</div>
            </div>
            <FiChevronRight className="settings-arrow" />
          </div>
        </div>
      </div>

      {/* Logout */}
      <button className="logout-btn" onClick={handleLogout} id="logout-btn">
        <FiLogOut /> Sign Out
      </button>

      <div className="app-version">Medicine Notifier v1.0.0</div>
    </div>
  );
}
