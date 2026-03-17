import { Pill, Syringe, Sun, Activity, Droplets, Heart, Stethoscope, Thermometer, ShieldPlus } from 'lucide-react';

export const MEDICAL_ICONS = [
  'pill', 'syringe', 'sun', 'activity', 'droplets', 
  'heart', 'stethoscope', 'thermometer', 'shieldPlus'
];

export default function MedicineIcon({ name, size = 24, className = '', color = 'currentColor' }) {
  const props = { size, className, color };
  switch (name) {
    case 'pill': return <Pill {...props} />;
    case 'syringe': return <Syringe {...props} />;
    case 'sun': return <Sun {...props} />;
    case 'activity': return <Activity {...props} />;
    case 'droplets': return <Droplets {...props} />;
    case 'heart': return <Heart {...props} />;
    case 'stethoscope': return <Stethoscope {...props} />;
    case 'thermometer': return <Thermometer {...props} />;
    case 'shieldPlus': return <ShieldPlus {...props} />;
    default: return <Pill {...props} />;
  }
}
