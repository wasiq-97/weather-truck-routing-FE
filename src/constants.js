// Index in this array = risk level number used by the backend (0 = Low ... 4 = No Travel).
export const LEVELS = [
  { label: 'Low', color: '#22A06B', badge: 'bg-emerald-50 text-emerald-700', bar: 'bg-emerald-500' },
  { label: 'Moderate', color: '#F28C38', badge: 'bg-orange-50 text-orange-700', bar: 'bg-accent' },
  { label: 'High', color: '#E24B4A', badge: 'bg-red-50 text-red-700', bar: 'bg-red-500' },
  { label: 'Severe', color: '#C9372C', badge: 'bg-red-100 text-red-800', bar: 'bg-red-600' },
  { label: 'No Travel', color: '#5D1F1A', badge: 'bg-red-950 text-white', bar: 'bg-red-950' },
];

export const ROUTE_COLORS = ['#22A06B', '#3B82F6', '#F28C38'];

// Heat intensity (0-1) for each risk level, and the colour ramp the heat layer uses.
export const HEAT_INTENSITY = [0.15, 0.38, 0.62, 0.82, 1];
export const HEAT_GRADIENT = {
  0.1: '#22A06B',
  0.35: '#F28C38',
  0.6: '#E24B4A',
  0.8: '#C9372C',
  1: '#5D1F1A',
};

export const CHECKPOINT_INTERVALS = [10, 25, 50];
