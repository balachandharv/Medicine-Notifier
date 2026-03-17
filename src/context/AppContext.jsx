import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { format, addDays, isToday, isBefore, parseISO, differenceInDays } from 'date-fns';

const AppContext = createContext();

// Demo user data
const DEMO_USER = {
  id: 1,
  name: 'Balachandhar',
  email: 'bala@example.com',
  age: 22,
  phone: '+91 98765 43210',
  avatar: null,
  notificationsEnabled: true,
  soundEnabled: true,
  darkMode: false,
};

// Sample medicines for demo
const SAMPLE_MEDICINES = [
  {
    id: 1,
    name: 'Paracetamol',
    dosage: '500mg',
    frequency: 'Twice daily',
    times: ['08:00', '20:00'],
    timeLabels: ['Morning', 'Night'],
    startDate: '2026-03-01',
    endDate: '2026-04-01',
    totalQuantity: 60,
    remainingQuantity: 38,
    color: '#2563EB',
    icon: 'pill',
    instructions: 'Take after meals',
    category: 'Pain Relief',
  },
  {
    id: 2,
    name: 'Amoxicillin',
    dosage: '250mg',
    frequency: 'Three times daily',
    times: ['08:00', '14:00', '20:00'],
    timeLabels: ['Morning', 'Afternoon', 'Night'],
    startDate: '2026-03-10',
    endDate: '2026-03-24',
    totalQuantity: 42,
    remainingQuantity: 24,
    color: '#10B981',
    icon: 'activity',
    instructions: 'Take before meals',
    category: 'Antibiotic',
  },
  {
    id: 3,
    name: 'Vitamin D3',
    dosage: '1000 IU',
    frequency: 'Once daily',
    times: ['09:00'],
    timeLabels: ['Morning'],
    startDate: '2026-03-01',
    endDate: '2026-06-01',
    totalQuantity: 90,
    remainingQuantity: 72,
    color: '#F59E0B',
    icon: 'sun',
    instructions: 'Take with breakfast',
    category: 'Supplement',
  },
  {
    id: 4,
    name: 'Metformin',
    dosage: '500mg',
    frequency: 'Twice daily',
    times: ['07:30', '19:30'],
    timeLabels: ['Morning', 'Evening'],
    startDate: '2026-02-15',
    endDate: '2026-05-15',
    totalQuantity: 180,
    remainingQuantity: 120,
    color: '#8B5CF6',
    icon: 'syringe',
    instructions: 'Take with meals',
    category: 'Diabetes',
  },
];

// Generate logs for the past 14 days
function generateSampleLogs(medicines) {
  const logs = [];
  const today = new Date();

  for (let i = 13; i >= 0; i--) {
    const date = addDays(today, -i);
    const dateStr = format(date, 'yyyy-MM-dd');

    medicines.forEach((med) => {
      med.times.forEach((time, idx) => {
        const taken = Math.random() > 0.15; // 85% adherence
        logs.push({
          id: `${dateStr}-${med.id}-${idx}`,
          medicineId: med.id,
          medicineName: med.name,
          medicineIcon: med.icon,
          date: dateStr,
          time: time,
          timeLabel: med.timeLabels[idx],
          status: taken ? 'taken' : 'missed',
          takenAt: taken
            ? `${dateStr}T${time}:${String(Math.floor(Math.random() * 30)).padStart(2, '0')}`
            : null,
        });
      });
    });
  }

  return logs;
}

export function AppProvider({ children }) {
  const [user, setUser] = useState(DEMO_USER);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [medicines, setMedicines] = useState(SAMPLE_MEDICINES);
  const [logs, setLogs] = useState(() => generateSampleLogs(SAMPLE_MEDICINES));
  const [notifications, setNotifications] = useState([]);

  // Get today's schedule
  const getTodaySchedule = useCallback(() => {
    const todayStr = format(new Date(), 'yyyy-MM-dd');
    const schedule = [];

    medicines.forEach((med) => {
      med.times.forEach((time, idx) => {
        const log = logs.find(
          (l) => l.date === todayStr && l.medicineId === med.id && l.time === time
        );
        schedule.push({
          id: `${todayStr}-${med.id}-${idx}`,
          medicine: med,
          time: time,
          timeLabel: med.timeLabels[idx],
          status: log ? log.status : 'pending',
        });
      });
    });

    // Sort by time
    schedule.sort((a, b) => a.time.localeCompare(b.time));
    return schedule;
  }, [medicines, logs]);

  // Mark medicine as taken
  const markAsTaken = useCallback(
    (medicineId, time) => {
      const todayStr = format(new Date(), 'yyyy-MM-dd');
      const now = new Date();

      setLogs((prev) => {
        const existingIdx = prev.findIndex(
          (l) => l.date === todayStr && l.medicineId === medicineId && l.time === time
        );

        const med = medicines.find((m) => m.id === medicineId);
        const timeIdx = med?.times.indexOf(time) ?? 0;

        const newLog = {
          id: `${todayStr}-${medicineId}-${timeIdx}`,
          medicineId,
          medicineName: med?.name || '',
          medicineIcon: med?.icon || 'pill',
          date: todayStr,
          time,
          timeLabel: med?.timeLabels[timeIdx] || '',
          status: 'taken',
          takenAt: now.toISOString(),
        };

        if (existingIdx >= 0) {
          const updated = [...prev];
          updated[existingIdx] = newLog;
          return updated;
        }
        return [...prev, newLog];
      });

      // Decrease remaining quantity
      setMedicines((prev) =>
        prev.map((m) =>
          m.id === medicineId
            ? { ...m, remainingQuantity: Math.max(0, m.remainingQuantity - 1) }
            : m
        )
      );
    },
    [medicines]
  );

  // Mark as missed
  const markAsMissed = useCallback(
    (medicineId, time) => {
      const todayStr = format(new Date(), 'yyyy-MM-dd');

      setLogs((prev) => {
        const existingIdx = prev.findIndex(
          (l) => l.date === todayStr && l.medicineId === medicineId && l.time === time
        );

        const med = medicines.find((m) => m.id === medicineId);
        const timeIdx = med?.times.indexOf(time) ?? 0;

        const newLog = {
          id: `${todayStr}-${medicineId}-${timeIdx}`,
          medicineId,
          medicineName: med?.name || '',
          medicineIcon: med?.icon || 'pill',
          date: todayStr,
          time,
          timeLabel: med?.timeLabels[timeIdx] || '',
          status: 'missed',
          takenAt: null,
        };

        if (existingIdx >= 0) {
          const updated = [...prev];
          updated[existingIdx] = newLog;
          return updated;
        }
        return [...prev, newLog];
      });
    },
    [medicines]
  );

  // Add new medicine
  const addMedicine = useCallback((medicine) => {
    const newMedicine = {
      ...medicine,
      id: Date.now(),
      remainingQuantity: medicine.totalQuantity,
    };
    setMedicines((prev) => [...prev, newMedicine]);
    return newMedicine;
  }, []);

  // Delete medicine
  const deleteMedicine = useCallback((id) => {
    setMedicines((prev) => prev.filter((m) => m.id !== id));
    setLogs((prev) => prev.filter((l) => l.medicineId !== id));
  }, []);

  // Get adherence stats
  const getAdherenceStats = useCallback(
    (days = 7) => {
      const today = new Date();
      const recentLogs = logs.filter((l) => {
        const logDate = parseISO(l.date);
        return differenceInDays(today, logDate) < days;
      });

      const taken = recentLogs.filter((l) => l.status === 'taken').length;
      const missed = recentLogs.filter((l) => l.status === 'missed').length;
      const total = taken + missed;
      const rate = total > 0 ? Math.round((taken / total) * 100) : 0;

      return { taken, missed, total, rate };
    },
    [logs]
  );

  // Get refill alerts
  const getRefillAlerts = useCallback(() => {
    return medicines
      .map((med) => {
        const dailyDoses = med.times.length;
        const daysRemaining =
          dailyDoses > 0 ? Math.floor(med.remainingQuantity / dailyDoses) : 0;
        const predictedEndDate = addDays(new Date(), daysRemaining);

        return {
          medicine: med,
          daysRemaining,
          predictedEndDate,
          needsRefill: daysRemaining <= 5,
          isUrgent: daysRemaining <= 2,
        };
      })
      .sort((a, b) => a.daysRemaining - b.daysRemaining);
  }, [medicines]);

  // Get daily chart data
  const getDailyChartData = useCallback(
    (days = 7) => {
      const data = [];
      const today = new Date();

      for (let i = days - 1; i >= 0; i--) {
        const date = addDays(today, -i);
        const dateStr = format(date, 'yyyy-MM-dd');
        const dayLogs = logs.filter((l) => l.date === dateStr);

        const taken = dayLogs.filter((l) => l.status === 'taken').length;
        const missed = dayLogs.filter((l) => l.status === 'missed').length;

        data.push({
          date: format(date, 'EEE'),
          fullDate: dateStr,
          taken,
          missed,
          total: taken + missed,
          rate: taken + missed > 0 ? Math.round((taken / (taken + missed)) * 100) : 0,
        });
      }

      return data;
    },
    [logs]
  );

  // Login
  const login = useCallback((email, password) => {
    // Demo login
    setIsAuthenticated(true);
    return true;
  }, []);

  // Logout
  const logout = useCallback(() => {
    setIsAuthenticated(false);
  }, []);

  // Signup
  const signup = useCallback((name, email, password) => {
    setUser((prev) => ({ ...prev, name, email }));
    setIsAuthenticated(true);
    return true;
  }, []);

  const value = {
    user,
    setUser,
    isAuthenticated,
    medicines,
    setMedicines,
    logs,
    notifications,
    setNotifications,
    getTodaySchedule,
    markAsTaken,
    markAsMissed,
    addMedicine,
    deleteMedicine,
    getAdherenceStats,
    getRefillAlerts,
    getDailyChartData,
    login,
    logout,
    signup,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

export default AppContext;
