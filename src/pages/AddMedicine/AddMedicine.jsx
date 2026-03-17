import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { FiArrowLeft, FiPlus, FiX, FiCheck, FiPackage, FiClock, FiBox, FiEdit3, FiCheckCircle } from 'react-icons/fi';
import { format } from 'date-fns';
import MedicineIcon, { MEDICAL_ICONS } from '../../components/MedicineIcon';
import './AddMedicine.css';

const ICONS = MEDICAL_ICONS;
const COLORS = ['#2563EB', '#10B981', '#F59E0B', '#8B5CF6', '#EF4444', '#EC4899', '#06B6D4', '#F97316'];
const CATEGORIES = ['Pain Relief', 'Antibiotic', 'Supplement', 'Diabetes', 'Heart', 'Allergy', 'Digestive', 'Other'];

export default function AddMedicine() {
  const navigate = useNavigate();
  const { addMedicine } = useApp();
  const [showSuccess, setShowSuccess] = useState(false);

  const [form, setForm] = useState({
    name: '',
    dosage: '',
    category: 'Other',
    instructions: '',
    startDate: format(new Date(), 'yyyy-MM-dd'),
    endDate: '',
    totalQuantity: '',
    icon: 'pill',
    color: '#2563EB',
    timeSlots: [{ time: '08:00', label: 'Morning' }],
  });

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const addTimeSlot = () => {
    const labels = ['Morning', 'Afternoon', 'Evening', 'Night', 'Custom'];
    const times = ['08:00', '13:00', '18:00', '21:00', '12:00'];
    const idx = Math.min(form.timeSlots.length, labels.length - 1);
    setForm((prev) => ({
      ...prev,
      timeSlots: [...prev.timeSlots, { time: times[idx], label: labels[idx] }],
    }));
  };

  const removeTimeSlot = (idx) => {
    if (form.timeSlots.length <= 1) return;
    setForm((prev) => ({
      ...prev,
      timeSlots: prev.timeSlots.filter((_, i) => i !== idx),
    }));
  };

  const updateTimeSlot = (idx, field, value) => {
    setForm((prev) => ({
      ...prev,
      timeSlots: prev.timeSlots.map((slot, i) =>
        i === idx ? { ...slot, [field]: value } : slot
      ),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;

    const frequency =
      form.timeSlots.length === 1
        ? 'Once daily'
        : form.timeSlots.length === 2
        ? 'Twice daily'
        : `${form.timeSlots.length} times daily`;

    addMedicine({
      name: form.name,
      dosage: form.dosage || 'As prescribed',
      frequency,
      times: form.timeSlots.map((s) => s.time),
      timeLabels: form.timeSlots.map((s) => s.label),
      startDate: form.startDate,
      endDate: form.endDate || '',
      totalQuantity: parseInt(form.totalQuantity) || 30,
      color: form.color,
      icon: form.icon,
      instructions: form.instructions || 'Take as directed',
      category: form.category,
    });

    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      navigate('/dashboard');
    }, 2000);
  };

  return (
    <div className="add-medicine-page" id="add-medicine-page">
      {/* Header */}
      <div className="page-header">
        <button className="back-btn" onClick={() => navigate(-1)} id="add-back-btn">
          <FiArrowLeft />
        </button>
        <h1 className="page-header-title">Add Medicine</h1>
      </div>

      <form className="add-form" onSubmit={handleSubmit}>
        {/* Basic Info */}
        <div className="form-card">
          <div className="form-card-title">
            <span className="form-card-icon"><FiPackage /></span>
            Medicine Details
          </div>

          <div className="form-group">
            <label className="form-label">Medicine Name *</label>
            <input
              className="form-input-styled"
              type="text"
              placeholder="e.g. Paracetamol"
              value={form.name}
              onChange={(e) => updateField('name', e.target.value)}
              required
              id="med-name-input"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Dosage</label>
              <input
                className="form-input-styled"
                type="text"
                placeholder="e.g. 500mg"
                value={form.dosage}
                onChange={(e) => updateField('dosage', e.target.value)}
                id="med-dosage-input"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select
                className="form-input-styled"
                value={form.category}
                onChange={(e) => updateField('category', e.target.value)}
                id="med-category-select"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Instructions</label>
            <textarea
              className="form-input-styled"
              placeholder="e.g. Take after meals with water"
              value={form.instructions}
              onChange={(e) => updateField('instructions', e.target.value)}
              id="med-instructions-input"
            />
          </div>
        </div>

        {/* Schedule */}
        <div className="form-card">
          <div className="form-card-title">
            <span className="form-card-icon"><FiClock /></span>
            Schedule
          </div>

          <div className="time-slots-container">
            {form.timeSlots.map((slot, idx) => (
              <div className="time-slot-row" key={idx}>
                <input
                  className="form-input-styled time-slot-label"
                  type="text"
                  placeholder="Label"
                  value={slot.label}
                  onChange={(e) => updateTimeSlot(idx, 'label', e.target.value)}
                />
                <input
                  className="form-input-styled time-slot-input"
                  type="time"
                  value={slot.time}
                  onChange={(e) => updateTimeSlot(idx, 'time', e.target.value)}
                />
                {form.timeSlots.length > 1 && (
                  <button
                    type="button"
                    className="remove-time-btn"
                    onClick={() => removeTimeSlot(idx)}
                  >
                    <FiX />
                  </button>
                )}
              </div>
            ))}

            {form.timeSlots.length < 5 && (
              <button type="button" className="add-time-btn" onClick={addTimeSlot}>
                <FiPlus /> Add Time Slot
              </button>
            )}
          </div>

          <div className="form-row" style={{ marginTop: 16 }}>
            <div className="form-group">
              <label className="form-label">Start Date</label>
              <input
                className="form-input-styled"
                type="date"
                value={form.startDate}
                onChange={(e) => updateField('startDate', e.target.value)}
                id="med-start-date"
              />
            </div>
            <div className="form-group">
              <label className="form-label">End Date</label>
              <input
                className="form-input-styled"
                type="date"
                value={form.endDate}
                onChange={(e) => updateField('endDate', e.target.value)}
                id="med-end-date"
              />
            </div>
          </div>
        </div>

        {/* Stock */}
        <div className="form-card">
          <div className="form-card-title">
            <span className="form-card-icon"><FiBox /></span>
            Stock Information
          </div>

          <div className="form-group">
            <label className="form-label">Total Quantity Purchased</label>
            <input
              className="form-input-styled"
              type="number"
              placeholder="e.g. 30"
              value={form.totalQuantity}
              onChange={(e) => updateField('totalQuantity', e.target.value)}
              min="1"
              id="med-quantity-input"
            />
          </div>
        </div>

        {/* Appearance */}
        <div className="form-card">
          <div className="form-card-title">
            <span className="form-card-icon"><FiEdit3 /></span>
            Appearance
          </div>

          <div className="form-group">
            <label className="form-label">Icon</label>
            <div className="icon-picker">
              {ICONS.map((icon) => (
                <div
                  key={icon}
                  className={`icon-option ${form.icon === icon ? 'selected' : ''}`}
                  onClick={() => updateField('icon', icon)}
                >
                  {icon === form.icon ? <MedicineIcon name={icon} size={22} color={form.color} /> : <MedicineIcon name={icon} size={22} color="#94A3B8" />}
                </div>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Color</label>
            <div className="color-picker">
              {COLORS.map((color) => (
                <div
                  key={color}
                  className={`color-option ${form.color === color ? 'selected' : ''}`}
                  style={{ background: color }}
                  onClick={() => updateField('color', color)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Submit */}
        <button type="submit" className="submit-btn" id="add-medicine-submit">
          <FiCheck /> Add Medicine
        </button>
      </form>

      {/* Success Modal */}
      {showSuccess && (
        <div className="success-overlay">
          <div className="success-card">
            <div className="success-icon"><FiCheckCircle size={40} color="#10B981" /></div>
            <h3 className="success-title">Medicine Added!</h3>
            <p className="success-desc">
              {form.name} has been added to your schedule successfully.
            </p>
            <button
              className="success-btn"
              onClick={() => {
                setShowSuccess(false);
                navigate('/dashboard');
              }}
            >
              Go to Dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
