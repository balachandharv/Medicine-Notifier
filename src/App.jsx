import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useApp } from './context/AppContext';
import BottomNav from './components/BottomNav/BottomNav';

// Pages
import Onboarding from './pages/Onboarding/Onboarding';
import Dashboard from './pages/Dashboard/Dashboard';
import AddMedicine from './pages/AddMedicine/AddMedicine';
import History from './pages/History/History';
import Reports from './pages/Reports/Reports';
import Pharmacy from './pages/Pharmacy/Pharmacy';
import Profile from './pages/Profile/Profile';

import './App.css';

// Protected Route wrapper
function ProtectedRoute({ children }) {
  const { isAuthenticated } = useApp();
  
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  
  return children;
}

// App Layout with conditional bottom nav
function AppLayout() {
  const location = useLocation();
  const hideNavRoutes = ['/', '/add', '/pharmacy'];
  const showNav = !hideNavRoutes.includes(location.pathname);

  return (
    <div className="page-wrapper">
      <Routes>
        <Route path="/" element={<Onboarding />} />
        
        {/* Protected Routes */}
        <Route path="/dashboard" element={
          <ProtectedRoute><Dashboard /></ProtectedRoute>
        } />
        <Route path="/add" element={
          <ProtectedRoute><AddMedicine /></ProtectedRoute>
        } />
        <Route path="/history" element={
          <ProtectedRoute><History /></ProtectedRoute>
        } />
        <Route path="/reports" element={
          <ProtectedRoute><Reports /></ProtectedRoute>
        } />
        <Route path="/pharmacy" element={
          <ProtectedRoute><Pharmacy /></ProtectedRoute>
        } />
        <Route path="/profile" element={
          <ProtectedRoute><Profile /></ProtectedRoute>
        } />
        
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      
      {showNav && <BottomNav />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppLayout />
      <Toaster 
        position="top-center"
        toastOptions={{
          style: {
            borderRadius: '12px',
            background: '#333',
            color: '#fff',
            fontFamily: 'var(--font-primary)',
            fontSize: '14px',
          },
        }}
      />
    </Router>
  );
}

export default App;
