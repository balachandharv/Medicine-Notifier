import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { format } from 'date-fns';
import {
  FiCheck,
  FiX,
  FiChevronRight,
  FiCalendar,
  FiMapPin,
  FiBarChart2,
  FiPackage,
  FiUser,
  FiAlertTriangle,
  FiAlertCircle,
  FiCheckCircle,
  FiPlus,
  FiClock
} from 'react-icons/fi';
import MedicineIcon from '../../components/MedicineIcon';
import './Dashboard.css';

export default function Dashboard() {
  const {
    user,
    getTodaySchedule,
    getAdherenceStats,
    getRefillAlerts,
    markAsTaken,
    markAsMissed,
    medicines,
  } = useApp();
  const navigate = useNavigate();

  const schedule = useMemo(() => getTodaySchedule(), [getTodaySchedule]);
  const stats = useMemo(() => getAdherenceStats(7), [getAdherenceStats]);
  const refillAlerts = useMemo(() => getRefillAlerts(), [getRefillAlerts]);
  const urgentRefills = refillAlerts.filter((r) => r.needsRefill);

  const today = format(new Date(), 'EEEE, MMMM d');
  const currentHour = new Date().getHours();
  const greeting =
    currentHour < 12 ? 'Good Morning' : currentHour < 17 ? 'Good Afternoon' : 'Good Evening';

  const pendingCount = schedule.filter((s) => s.status === 'pending').length;
  const takenCount = schedule.filter((s) => s.status === 'taken').length;
  const missedCount = schedule.filter((s) => s.status === 'missed').length;

  return (
    <div className="dashboard-page" id="dashboard-page">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-top">
          <div>
            <p className="header-greeting">{greeting}</p>
            <h1 className="header-name">{user.name}</h1>
          </div>
          <div
            className="header-avatar"
            onClick={() => navigate('/profile')}
            id="header-avatar-btn"
          >
            <FiUser size={24} />
          </div>
        </div>

        <div className="header-stats">
          <div className="header-stat">
            <div className="header-stat-value">{pendingCount}</div>
            <div className="header-stat-label">Pending</div>
          </div>
          <div className="header-stat">
            <div className="header-stat-value">{takenCount}</div>
            <div className="header-stat-label">Taken</div>
          </div>
          <div className="header-stat">
            <div className="header-stat-value">{stats.rate}%</div>
            <div className="header-stat-label">Adherence</div>
          </div>
        </div>
      </header>

      {/* Refill Alert */}
      {urgentRefills.length > 0 && (
        <div className="dashboard-section">
          {urgentRefills.slice(0, 1).map((alert) => (
            <div
              key={alert.medicine.id}
              className={`refill-alert-banner ${alert.isUrgent ? 'urgent' : ''}`}
              onClick={() => navigate('/reports')}
              id="refill-alert-banner"
            >
              <div className="refill-icon">
                {alert.isUrgent ? <FiAlertCircle color="#EF4444" size={24} /> : <FiAlertTriangle color="#F59E0B" size={24} />}
              </div>
              <div className="refill-text">
                <div className="refill-title">
                  {alert.isUrgent ? 'Urgent Refill Needed!' : 'Refill Reminder'}
                </div>
                <div className="refill-desc">
                  {alert.medicine.name} – {alert.daysRemaining} days of stock remaining
                </div>
              </div>
              <FiChevronRight className="refill-arrow" />
            </div>
          ))}
        </div>
      )}

      {/* Today's Schedule */}
      <div className="dashboard-section">
        <div className="section-header">
          <h2 className="section-title">Today's Schedule</h2>
          <span className="section-action" onClick={() => navigate('/history')}>
            View All
          </span>
        </div>

        {schedule.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon"><FiCheckCircle size={48} color="#10B981" /></div>
            <h3 className="empty-state-title">No medicines today</h3>
            <p className="empty-state-desc">
              You don't have any medicines scheduled. Tap + to add one.
            </p>
          </div>
        ) : (
          schedule.map((item, idx) => (
            <div
              key={item.id}
              className={`schedule-card ${item.status}`}
              style={{ animationDelay: `${idx * 0.08}s` }}
              id={`schedule-card-${idx}`}
            >
              <div
                className="schedule-icon"
                style={{ background: `${item.medicine.color}15` }}
              >
                <MedicineIcon name={item.medicine.icon} size={26} color={item.medicine.color} />
              </div>

              <div className="schedule-info">
                <div className="schedule-name">{item.medicine.name}</div>
                <div className="schedule-meta">
                  <span className="schedule-time">{item.time}</span>
                  <span className="schedule-time-label">{item.timeLabel}</span>
                </div>
                <div className="schedule-dosage">
                  {item.medicine.dosage} · {item.medicine.instructions}
                </div>
              </div>

              {item.status === 'pending' ? (
                <div className="schedule-actions">
                  <button
                    className="action-btn action-btn-take"
                    onClick={() => markAsTaken(item.medicine.id, item.time)}
                    title="Mark as Taken"
                    id={`take-btn-${idx}`}
                  >
                    <FiCheck />
                  </button>
                  <button
                    className="action-btn action-btn-miss"
                    onClick={() => markAsMissed(item.medicine.id, item.time)}
                    title="Mark as Missed"
                    id={`miss-btn-${idx}`}
                  >
                    <FiX />
                  </button>
                </div>
              ) : (
                <div className={`status-badge ${item.status}`}>
                  {item.status === 'taken' ? (
                    <>
                      <FiCheck size={14} /> Taken
                    </>
                  ) : (
                    <>
                      <FiX size={14} /> Missed
                    </>
                  )}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Quick Actions */}
      <div className="dashboard-section">
        <div className="section-header">
          <h2 className="section-title">Quick Actions</h2>
        </div>
      </div>
      <div className="quick-actions">
        <div
          className="quick-action-card"
          onClick={() => navigate('/add')}
          id="quick-add-medicine"
        >
          <div
            className="quick-action-icon"
            style={{ background: '#EFF6FF' }}
          >
            <FiPlus color="#2563EB" />
          </div>
          <div className="quick-action-title">Add Medicine</div>
          <div className="quick-action-desc">New prescription</div>
        </div>

        <div
          className="quick-action-card"
          onClick={() => navigate('/reports')}
          id="quick-view-reports"
        >
          <div
            className="quick-action-icon"
            style={{ background: '#ECFDF5' }}
          >
            <FiBarChart2 color="#10B981" />
          </div>
          <div className="quick-action-title">View Reports</div>
          <div className="quick-action-desc">Health insights</div>
        </div>

        <div
          className="quick-action-card"
          onClick={() => navigate('/pharmacy')}
          id="quick-find-pharmacy"
        >
          <div
            className="quick-action-icon"
            style={{ background: '#FEF3C7' }}
          >
            <FiMapPin color="#F59E0B" />
          </div>
          <div className="quick-action-title">Find Pharmacy</div>
          <div className="quick-action-desc">Nearby stores</div>
        </div>

        <div
          className="quick-action-card"
          onClick={() => navigate('/history')}
          id="quick-view-history"
        >
          <div
            className="quick-action-icon"
            style={{ background: '#F5F3FF' }}
          >
            <FiClock color="#8B5CF6" />
          </div>
          <div className="quick-action-title">History</div>
          <div className="quick-action-desc">Past records</div>
        </div>
      </div>
    </div>
  );
}
