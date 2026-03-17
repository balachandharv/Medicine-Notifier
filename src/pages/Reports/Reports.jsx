import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { format, addDays } from 'date-fns';
import { FiArrowLeft, FiDownload, FiTrendingUp } from 'react-icons/fi';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Bar, Doughnut, Line } from 'react-chartjs-2';
import MedicineIcon from '../../components/MedicineIcon';
import './Reports.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function Reports() {
  const {
    getDailyChartData,
    getAdherenceStats,
    getRefillAlerts,
    medicines,
    logs,
  } = useApp();
  const navigate = useNavigate();
  const [tab, setTab] = useState('weekly');

  const days = tab === 'weekly' ? 7 : 14;
  const chartData = useMemo(() => getDailyChartData(days), [getDailyChartData, days]);
  const stats = useMemo(() => getAdherenceStats(days), [getAdherenceStats, days]);
  const refillAlerts = useMemo(() => getRefillAlerts(), [getRefillAlerts]);

  // Bar chart config
  const barData = {
    labels: chartData.map((d) => d.date),
    datasets: [
      {
        label: 'Taken',
        data: chartData.map((d) => d.taken),
        backgroundColor: '#10B981',
        borderRadius: 6,
        borderSkipped: false,
      },
      {
        label: 'Missed',
        data: chartData.map((d) => d.missed),
        backgroundColor: '#FCA5A5',
        borderRadius: 6,
        borderSkipped: false,
      },
    ],
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          pointStyle: 'circle',
          padding: 16,
          font: { family: "'Plus Jakarta Sans'", size: 12, weight: '600' },
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { font: { family: "'Plus Jakarta Sans'", size: 11 } },
      },
      y: {
        beginAtZero: true,
        grid: { color: '#F1F5F9' },
        ticks: {
          stepSize: 1,
          font: { family: "'Plus Jakarta Sans'", size: 11 },
        },
      },
    },
  };

  // Adherence line chart
  const lineData = {
    labels: chartData.map((d) => d.date),
    datasets: [
      {
        label: 'Adherence %',
        data: chartData.map((d) => d.rate),
        borderColor: '#2563EB',
        backgroundColor: 'rgba(37, 99, 235, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointBackgroundColor: '#2563EB',
        pointBorderWidth: 2,
        pointBorderColor: 'white',
      },
    ],
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { font: { family: "'Plus Jakarta Sans'", size: 11 } },
      },
      y: {
        min: 0,
        max: 100,
        grid: { color: '#F1F5F9' },
        ticks: {
          stepSize: 25,
          callback: (v) => `${v}%`,
          font: { family: "'Plus Jakarta Sans'", size: 11 },
        },
      },
    },
  };

  // Doughnut chart
  const doughnutData = {
    labels: ['Taken', 'Missed'],
    datasets: [
      {
        data: [stats.taken, stats.missed],
        backgroundColor: ['#10B981', '#FCA5A5'],
        borderWidth: 0,
        cutout: '75%',
      },
    ],
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          usePointStyle: true,
          pointStyle: 'circle',
          padding: 16,
          font: { family: "'Plus Jakarta Sans'", size: 12, weight: '600' },
        },
      },
    },
  };

  // Medicine breakdown
  const medicineStats = useMemo(() => {
    return medicines.map((med) => {
      const medLogs = logs.filter((l) => l.medicineId === med.id);
      const taken = medLogs.filter((l) => l.status === 'taken').length;
      const total = medLogs.length;
      const rate = total > 0 ? Math.round((taken / total) * 100) : 0;
      return { medicine: med, taken, total, rate };
    });
  }, [medicines, logs]);

  return (
    <div className="reports-page" id="reports-page">
      {/* Header */}
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate('/dashboard')} id="reports-back">
          <FiArrowLeft />
        </button>
        <h1 className="page-header-title">Reports</h1>
      </div>

      {/* Tabs */}
      <div className="reports-tabs">
        <button
          className={`report-tab ${tab === 'weekly' ? 'active' : ''}`}
          onClick={() => setTab('weekly')}
        >
          Weekly
        </button>
        <button
          className={`report-tab ${tab === 'biweekly' ? 'active' : ''}`}
          onClick={() => setTab('biweekly')}
        >
          Bi-Weekly
        </button>
      </div>

      {/* Adherence Score */}
      <div className="adherence-card">
        <div className="adherence-label">Overall Adherence</div>
        <div className="adherence-value">
          {stats.rate}
          <span className="adherence-suffix">%</span>
        </div>
        <div className="adherence-change">
          <FiTrendingUp size={14} />
          {stats.taken} of {stats.total} doses taken
        </div>
      </div>

      {/* Bar Chart */}
      <div className="chart-card">
        <div className="chart-header">
          <div>
            <div className="chart-title">Daily Intake</div>
            <div className="chart-subtitle">Taken vs Missed doses</div>
          </div>
        </div>
        <div className="chart-wrapper">
          <Bar data={barData} options={barOptions} />
        </div>
      </div>

      {/* Line Chart */}
      <div className="chart-card">
        <div className="chart-header">
          <div>
            <div className="chart-title">Adherence Trend</div>
            <div className="chart-subtitle">Daily adherence percentage</div>
          </div>
        </div>
        <div className="chart-wrapper">
          <Line data={lineData} options={lineOptions} />
        </div>
      </div>

      {/* Doughnut Chart */}
      <div className="chart-card">
        <div className="chart-header">
          <div>
            <div className="chart-title">Overall Breakdown</div>
            <div className="chart-subtitle">Total distribution</div>
          </div>
        </div>
        <div className="chart-wrapper" style={{ height: 240 }}>
          <Doughnut data={doughnutData} options={doughnutOptions} />
        </div>
      </div>

      {/* Medicine Breakdown */}
      <div className="dashboard-section">
        <div className="section-header">
          <h2 className="section-title">Medicine Breakdown</h2>
        </div>
      </div>
      <div className="breakdown-list">
        {medicineStats.map(({ medicine, taken, total, rate }) => (
          <div className="breakdown-item" key={medicine.id}>
            <div
              className="breakdown-icon"
              style={{ background: `${medicine.color}15` }}
            >
              <MedicineIcon name={medicine.icon} size={24} color={medicine.color} />
            </div>
            <div className="breakdown-info">
              <div className="breakdown-name">{medicine.name}</div>
              <div className="breakdown-meta">
                {taken}/{total} doses · {medicine.dosage}
              </div>
              <div className="breakdown-progress-bar">
                <div
                  className="breakdown-progress-fill"
                  style={{
                    width: `${rate}%`,
                    background: rate >= 80 ? '#10B981' : rate >= 50 ? '#F59E0B' : '#EF4444',
                  }}
                />
              </div>
            </div>
            <div className="breakdown-rate">{rate}%</div>
          </div>
        ))}
      </div>

      {/* Refill Alerts */}
      <div className="dashboard-section">
        <div className="section-header">
          <h2 className="section-title">Stock & Refill</h2>
        </div>
      </div>
      <div className="refill-section">
        {refillAlerts.map((alert) => (
          <div
            key={alert.medicine.id}
            className={`refill-card ${
              alert.isUrgent ? 'urgent' : alert.needsRefill ? 'warning' : 'good'
            }`}
          >
            <div
              className="breakdown-icon"
              style={{ background: `${alert.medicine.color}15` }}
            >
              <MedicineIcon name={alert.medicine.icon} size={24} color={alert.medicine.color} />
            </div>
            <div className="breakdown-info">
              <div className="breakdown-name">{alert.medicine.name}</div>
              <div className="breakdown-meta">
                {alert.medicine.remainingQuantity} pills remaining · Ends{' '}
                {format(alert.predictedEndDate, 'MMM d')}
              </div>
            </div>
            <div className="refill-stock">
              <div
                className={`refill-days ${
                  alert.isUrgent ? 'urgent' : alert.needsRefill ? 'warning' : 'good'
                }`}
              >
                {alert.daysRemaining}
              </div>
              <div className="refill-days-label">days left</div>
            </div>
          </div>
        ))}
      </div>

      {/* Download */}
      <button className="download-btn" id="download-report-btn">
        <FiDownload /> Download Report as PDF
      </button>
    </div>
  );
}
