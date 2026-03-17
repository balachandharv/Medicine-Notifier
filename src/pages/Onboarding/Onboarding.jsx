import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { FiBell, FiShield, FiTrendingUp, FiMapPin, FiBarChart2 } from 'react-icons/fi';
import { Activity, Pill } from 'lucide-react';
import './Onboarding.css';

export default function Onboarding() {
  const [mode, setMode] = useState('welcome'); // welcome, login, signup
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, signup } = useApp();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    login(email, password);
    navigate('/dashboard');
  };

  const handleSignup = (e) => {
    e.preventDefault();
    signup(name, email, password);
    navigate('/dashboard');
  };

  const handleDemo = () => {
    login('demo@example.com', 'demo');
    navigate('/dashboard');
  };

  const features = [
    { icon: <FiBell size={16} />, label: 'Smart Reminders' },
    { icon: <FiBarChart2 size={16} />, label: 'Health Reports' },
    { icon: <Activity size={16} />, label: 'Refill Alerts' },
    { icon: <FiMapPin size={16} />, label: 'Find Pharmacy' },
  ];

  return (
    <div className="onboarding-page" id="onboarding-page">
      {/* Background shapes */}
      <div className="onboarding-bg-shapes">
        <div className="bg-shape bg-shape-1" />
        <div className="bg-shape bg-shape-2" />
        <div className="bg-shape bg-shape-3" />
      </div>

      <div className="onboarding-content">
        {/* App Icon */}
        <div className="onboarding-icon-container">
          <div className="onboarding-icon"><Pill size={48} color="white" /></div>
        </div>

        {/* Title */}
        <h1 className="onboarding-title">Medicine Notifier</h1>
        <p className="onboarding-subtitle">
          Never miss a dose again. Smart medication management with reminders,
          tracking, and health insights.
        </p>

        {/* Feature pills */}
        {mode === 'welcome' && (
          <div className="onboarding-features">
            {features.map((feat) => (
              <div key={feat.label} className="feature-pill">
                <span className="feature-pill-icon">{feat.icon}</span>
                {feat.label}
              </div>
            ))}
          </div>
        )}

        {/* Auth Forms */}
        <div className="auth-form-container">
          {mode === 'welcome' && (
            <div className="auth-form">
              <button className="auth-btn" onClick={() => setMode('login')} id="get-started-btn">
                Get Started
              </button>
              <div className="auth-divider">
                <div className="auth-divider-line" />
                <span className="auth-divider-text">or</span>
                <div className="auth-divider-line" />
              </div>
              <button className="demo-btn" onClick={handleDemo} id="demo-btn">
                Try Demo Mode
              </button>
            </div>
          )}

          {mode === 'login' && (
            <form className="auth-form" onSubmit={handleLogin}>
              <h2 className="auth-form-title">Welcome Back</h2>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input
                  className="form-input"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  id="login-email"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Password</label>
                <input
                  className="form-input"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  id="login-password"
                />
              </div>
              <button type="submit" className="auth-btn" id="login-btn">
                Sign In
              </button>
              <div className="auth-divider">
                <div className="auth-divider-line" />
                <span className="auth-divider-text">or</span>
                <div className="auth-divider-line" />
              </div>
              <button type="button" className="demo-btn" onClick={handleDemo}>
                Try Demo Mode
              </button>
              <p className="auth-toggle">
                Don't have an account?{' '}
                <span className="auth-toggle-link" onClick={() => setMode('signup')}>
                  Sign Up
                </span>
              </p>
            </form>
          )}

          {mode === 'signup' && (
            <form className="auth-form" onSubmit={handleSignup}>
              <h2 className="auth-form-title">Create Account</h2>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  className="form-input"
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  id="signup-name"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input
                  className="form-input"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  id="signup-email"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Password</label>
                <input
                  className="form-input"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  id="signup-password"
                />
              </div>
              <button type="submit" className="auth-btn" id="signup-btn">
                Create Account
              </button>
              <p className="auth-toggle">
                Already have an account?{' '}
                <span className="auth-toggle-link" onClick={() => setMode('login')}>
                  Sign In
                </span>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
