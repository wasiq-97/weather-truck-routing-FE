import { HEAT_GRADIENT } from '../constants';
import { formatTime } from '../format';

const legend = `linear-gradient(to right, ${Object.entries(HEAT_GRADIENT)
  .map(([stop, color]) => `${color} ${stop * 100}%`)
  .join(', ')})`;

export default function HeatmapControls({ departure, hour, maxHour, showHeat, onHourChange, onToggle }) {
  const time = formatTime(new Date(new Date(departure).getTime() + hour * 3600 * 1000).toISOString());
  return (
    <div className="absolute inset-x-3 bottom-3 z-[1000] rounded-2xl border border-primary/8 bg-white/95 p-3.5 shadow-card backdrop-blur-sm sm:inset-x-auto sm:left-1/2 sm:w-[28rem] sm:-translate-x-1/2">
      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2.5 font-bold text-primary">
          <span className="relative inline-flex h-5 w-9 items-center">
            <input
              type="checkbox"
              checked={showHeat}
              onChange={(e) => onToggle(e.target.checked)}
              className="peer sr-only"
            />
            <span className="absolute inset-0 rounded-full bg-primary/15 transition peer-checked:bg-accent" />
            <span className="absolute left-0.5 h-4 w-4 rounded-full bg-white shadow transition peer-checked:translate-x-4" />
          </span>
          Weather heatmap
        </label>
        <span className="rounded-full bg-cream px-2.5 py-1 text-xs font-semibold text-primary">
          +{hour}h · {time}
        </span>
      </div>
      <input
        type="range"
        min="0"
        max={maxHour}
        value={hour}
        disabled={!showHeat}
        onChange={(e) => onHourChange(Number(e.target.value))}
        aria-label="Forecast hour after departure"
        className="mt-3 w-full accent-accent disabled:opacity-40"
      />
      <div className="mt-2 flex items-center gap-2 text-xs font-medium text-secondary">
        <span>Low</span>
        <div className="h-2 flex-1 rounded-full" style={{ background: legend }} />
        <span>No Travel</span>
      </div>
    </div>
  );
}
