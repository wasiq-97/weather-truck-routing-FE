import { LEVELS } from '../constants';
import { formatTime } from '../format';

function sampleCheckpoints(checkpoints) {
  if (!checkpoints.length) return [];
  if (checkpoints.length <= 4) return checkpoints;
  const last = checkpoints.length - 1;
  const picks = [0, Math.round(last / 3), Math.round((2 * last) / 3), last];
  return [...new Set(picks)].map((i) => checkpoints[i]);
}

function WeatherGlyph({ cp }) {
  if (cp.snow_in_hr > 0.1) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
        <path d="M12 3v18M5 7l14 10M19 7 5 17M3 12h18" strokeLinecap="round" />
      </svg>
    );
  }
  if (cp.rain_in_hr > 0.1) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
        <path d="M8 18l1 2M12 18l1 2M16 18l1 2M7 15a4 4 0 0 1 .3-8 5.5 5.5 0 0 1 10.7 1.5A3.5 3.5 0 0 1 17 15H7z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (cp.wind_mph > 30) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
        <path d="M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h9a3 3 0 1 1-3 3" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.2 4.2l1.4 1.4m12.8 12.8 1.4 1.4M2 12h2m16 0h2M4.2 19.8l1.4-1.4m12.8-12.8 1.4-1.4" strokeLinecap="round" />
    </svg>
  );
}

export default function CheckpointTable({ route }) {
  const highlights = sampleCheckpoints(route.checkpoints);

  return (
    <section className="card overflow-hidden">
      <div className="border-b border-primary/5 bg-cream/50 px-4 py-3">
        <h2 className="text-sm font-bold text-primary">Checkpoint Forecast</h2>
        <p className="text-xs text-secondary">{route.name} · key stops along the corridor</p>
      </div>

      <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((cp, index) => {
          const level = LEVELS[cp.level];
          return (
            <div
              key={cp.mile}
              className={`relative px-4 py-4 ${index < highlights.length - 1 ? 'border-b border-primary/5 sm:border-b-0 sm:border-r' : ''}`}
            >
              <div className="flex items-center gap-2">
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-xl text-white"
                  style={{ background: level.color }}
                >
                  <WeatherGlyph cp={cp} />
                </span>
                <div>
                  <p className="text-sm font-bold text-primary">Mile {cp.mile}</p>
                  <p className="text-[11px] text-secondary">ETA {formatTime(cp.eta)}</p>
                </div>
              </div>
              <div className="mt-3 space-y-1 text-xs text-secondary">
                <p>
                  Wind <span className="font-semibold text-primary">{cp.wind_mph} mph</span>
                </p>
                <p>
                  Rain <span className="font-semibold text-primary">{cp.rain_in_hr} in/hr</span>
                </p>
                <p>
                  Snow <span className="font-semibold text-primary">{cp.snow_in_hr} in/hr</span>
                </p>
              </div>
              <span className={`mt-3 inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold ${level.badge}`}>
                {level.label}
              </span>
            </div>
          );
        })}
      </div>

      <div className="max-h-48 overflow-auto border-t border-primary/5">
        <table className="w-full text-left text-xs">
          <thead className="sticky top-0 bg-surface">
            <tr className="text-secondary">
              <th className="px-3 py-2 font-semibold">Mile</th>
              <th className="px-3 py-2 font-semibold">ETA</th>
              <th className="px-3 py-2 font-semibold">Wind</th>
              <th className="px-3 py-2 font-semibold">Rain</th>
              <th className="px-3 py-2 font-semibold">Snow</th>
              <th className="px-3 py-2 font-semibold">Risk</th>
            </tr>
          </thead>
          <tbody>
            {route.checkpoints.map((cp) => (
              <tr key={cp.mile} className="border-t border-primary/5 hover:bg-cream/40">
                <td className="px-3 py-2 font-semibold text-primary">{cp.mile}</td>
                <td className="px-3 py-2 text-secondary">{formatTime(cp.eta)}</td>
                <td className="px-3 py-2 text-secondary">{cp.wind_mph} mph</td>
                <td className="px-3 py-2 text-secondary">{cp.rain_in_hr}</td>
                <td className="px-3 py-2 text-secondary">{cp.snow_in_hr}</td>
                <td className="px-3 py-2">
                  <span className={`rounded-md px-1.5 py-0.5 font-bold ${LEVELS[cp.level].badge}`}>
                    {LEVELS[cp.level].label}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
