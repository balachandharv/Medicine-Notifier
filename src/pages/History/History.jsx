import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { format, parseISO, isToday, isYesterday } from 'date-fns';
import { FiArrowLeft, FiClipboard, FiCheck, FiX } from 'react-icons/fi';
import MedicineIcon from '../../components/MedicineIcon';
import './History.css';

export default function History() {
  const { logs, getAdherenceStats, medicines } = useApp();
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all'); // all, taken, missed
  const [medFilter, setMedFilter] = useState('all');

  const stats = useMemo(() => getAdherenceStats(14), [getAdherenceStats]);

  // Group logs by date
  const groupedLogs = useMemo(() => {
    let filtered = [...logs];

    if (filter !== 'all') {
      filtered = filtered.filter((l) => l.status === filter);
    }

    if (medFilter !== 'all') {
      filtered = filtered.filter((l) => l.medicineId === parseInt(medFilter));
    }

    // Sort by date desc, then time desc
    filtered.sort((a, b) => {
      if (a.date !== b.date) return b.date.localeCompare(a.date);
      return b.time.localeCompare(a.time);
    });

    const groups = {};
    filtered.forEach((log) => {
      if (!groups[log.date]) {
        groups[log.date] = [];
      }
      groups[log.date].push(log);
    });

    return groups;
  }, [logs, filter, medFilter]);

  const formatDateLabel = (dateStr) => {
    const date = parseISO(dateStr);
    if (isToday(date)) return 'Today';
    if (isYesterday(date)) return 'Yesterday';
    return format(date, 'EEEE, MMM d');
  };

  return (
    <div className="history-page" id="history-page">
      {/* Header */}
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate('/dashboard')} id="history-back">
          <FiArrowLeft />
        </button>
        <h1 className="page-header-title">History</h1>
      </div>

      {/* Summary */}
      <div className="history-summary">
        <div className="summary-card">
          <div className="summary-value taken">{stats.taken}</div>
          <div className="summary-label">Taken</div>
        </div>
        <div className="summary-card">
          <div className="summary-value missed">{stats.missed}</div>
          <div className="summary-label">Missed</div>
        </div>
        <div className="summary-card">
          <div className="summary-value rate">{stats.rate}%</div>
          <div className="summary-label">Rate</div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="history-tabs">
        {['all', 'taken', 'missed'].map((f) => (
          <button
            key={f}
            className={`history-tab ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
            id={`filter-${f}`}
          >
            {f === 'all' && <span style={{ marginRight: 4 }}><FiClipboard size={14} /></span>}
            {f === 'taken' && <span style={{ marginRight: 4 }}><FiCheck size={14} /></span>}
            {f === 'missed' && <span style={{ marginRight: 4 }}><FiX size={14} /></span>}
            {f === 'all' ? 'All' : f === 'taken' ? 'Taken' : 'Missed'}
          </button>
        ))}
      </div>

      {/* Medicine filter */}
      <div className="filter-row">
        <button
          className={`filter-chip ${medFilter === 'all' ? 'active' : ''}`}
          onClick={() => setMedFilter('all')}
        >
          All Medicines
        </button>
        {medicines.map((med) => (
          <button
            key={med.id}
            className={`filter-chip ${medFilter === String(med.id) ? 'active' : ''}`}
            onClick={() => setMedFilter(String(med.id))}
          >
            <span style={{ marginRight: 4 }}><MedicineIcon name={med.icon} size={14} /></span> {med.name}
          </button>
        ))}
      </div>

      {/* Grouped Log Items */}
      {Object.keys(groupedLogs).length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon"><FiClipboard color="#94A3B8" /></div>
          <h3 className="empty-state-title">No records found</h3>
          <p className="empty-state-desc">
            No medicine logs match your current filter.
          </p>
        </div>
      ) : (
        Object.entries(groupedLogs).map(([date, items]) => (
          <div className="date-group" key={date}>
            <div className="date-label">
              <span
                className={`date-dot ${isToday(parseISO(date)) ? 'today' : ''}`}
              />
              {formatDateLabel(date)}
            </div>
            {items.map((item) => (
              <div className="history-item" key={item.id}>
                <div
                  className="history-item-icon"
                  style={{
                    background:
                      item.status === 'taken'
                        ? 'var(--success-bg)'
                        : 'var(--danger-bg)',
                  }}
                >
                  <MedicineIcon 
                    name={item.medicineIcon} 
                    size={20} 
                    color={item.status === 'taken' ? '#059669' : '#DC2626'} 
                  />
                </div>
                <div className="history-item-info">
                  <div className="history-item-name">{item.medicineName}</div>
                  <div className="history-item-time">
                    {item.time} · {item.timeLabel}
                  </div>
                </div>
                <div className={`history-status ${item.status}`}>
                  {item.status}
                </div>
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
}
