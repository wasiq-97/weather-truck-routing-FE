import { LEVELS } from '../constants';
import { formatDuration } from '../format';
import RiskBar from './RiskBar';

function hazardLevel(milesByLevel, levels) {
  const high = levels.reduce((sum, i) => sum + (milesByLevel[i] || 0), 0);
  if (high === 0) return { label: 'None', tone: 'text-emerald-600' };
  if (high < 50) return { label: 'Low', tone: 'text-emerald-600' };
  if (high < 150) return { label: 'Moderate', tone: 'text-accent' };
  if (high < 300) return { label: 'High', tone: 'text-red-600' };
  return { label: 'Heavy', tone: 'text-red-700' };
}

function riskScore(route) {
  const miles = route.summary.miles_by_level;
  const total = miles.reduce((s, m) => s + m, 0) || 1;
  return Math.round(miles.reduce((s, m, level) => s + m * level, 0) / total * 25);
}

const hazardIcons = {
  wind: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
      <path d="M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h9a3 3 0 1 1-3 3" strokeLinecap="round" />
    </svg>
  ),
  rain: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
      <path d="M8 18l1 2M12 18l1 2M16 18l1 2M7 15a4 4 0 0 1 .3-8 5.5 5.5 0 0 1 10.7 1.5A3.5 3.5 0 0 1 17 15H7z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  snow: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
      <path d="M12 3v18M5 7l14 10M19 7 5 17M3 12h18" strokeLinecap="round" />
    </svg>
  ),
};

export default function RouteList({ routes, selectedId, onSelect }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {routes.map((route) => {
        const selected = route.id === selectedId;
        const { miles_by_level: miles, worst_level: worst } = route.summary;
        const score = riskScore(route);
        const wind = hazardLevel(miles, [2, 3, 4]);
        const rain = hazardLevel(miles, [1, 2]);
        const snow = hazardLevel(miles, [3, 4]);
        const worstMeta = LEVELS[worst];

        return (
          <article
            key={route.id}
            className={`card flex flex-col overflow-hidden transition ${
              selected ? 'ring-2 ring-accent ring-offset-2 ring-offset-surface' : 'hover:shadow-lg'
            }`}
          >
            <button
              type="button"
              onClick={() => onSelect(route.id)}
              aria-pressed={selected}
              className="flex flex-1 flex-col p-4 text-left focus:outline-none"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: route.color }} />
                  <span className="font-bold text-primary">{route.name}</span>
                </div>
                <div className="flex flex-wrap justify-end gap-1.5">
                  {route.recommended && (
                    <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                      Recommended
                    </span>
                  )}
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${worstMeta.badge}`}>
                    {worstMeta.label} Risk
                  </span>
                </div>
              </div>

              <p className="mt-3 text-2xl font-extrabold tracking-tight text-primary">
                {route.distance_mi.toLocaleString()} <span className="text-base font-semibold text-secondary">mi</span>
              </p>
              <p className="text-sm font-medium text-secondary">{formatDuration(route.duration_h)}</p>

              <div className="mt-3 grid grid-cols-3 gap-2">
                {[
                  { key: 'wind', label: 'Wind', meta: wind },
                  { key: 'rain', label: 'Rain', meta: rain },
                  { key: 'snow', label: 'Snow', meta: snow },
                ].map((item) => (
                  <div key={item.key} className="rounded-xl bg-surface px-2 py-2 text-center">
                    <span className={`mx-auto flex h-6 w-6 items-center justify-center ${item.meta.tone}`}>
                      {hazardIcons[item.key]}
                    </span>
                    <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-secondary/70">
                      {item.label}
                    </p>
                    <p className={`text-xs font-bold ${item.meta.tone}`}>{item.meta.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4">
                <RiskBar milesByLevel={miles} score={score} />
              </div>

              {route.recommended && route.reason ? (
                <p className="mt-3 text-xs font-semibold text-emerald-700">{route.reason}</p>
              ) : null}
            </button>

            <div className="border-t border-primary/5 px-4 py-3">
              <button
                type="button"
                onClick={() => onSelect(route.id)}
                className="w-full rounded-xl border border-primary/10 bg-surface py-2 text-xs font-bold text-primary transition hover:border-accent/40 hover:bg-cream"
              >
                View Details
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
