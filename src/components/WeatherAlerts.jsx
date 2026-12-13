import { LEVELS } from '../constants';

function buildAlerts(routes) {
  const alerts = [];
  const seen = new Set();

  for (const route of routes) {
    for (const cp of route.checkpoints) {
      if (cp.level < 2) continue;
      const kind =
        cp.wind_mph >= 35
          ? 'Strong Crosswinds'
          : cp.rain_in_hr >= 0.25
            ? 'Heavy Rain'
            : cp.snow_in_hr >= 0.15
              ? 'Snow Accumulation'
              : cp.level >= 3
                ? 'Reduced Visibility'
                : 'Elevated Weather Risk';
      const key = `${kind}-${Math.round(cp.mile / 50)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      alerts.push({
        id: key,
        title: kind,
        region: `Mile ${cp.mile} · ${route.name}`,
        level: cp.level,
        detail: `Wind ${cp.wind_mph} mph · Rain ${cp.rain_in_hr} in/hr · Snow ${cp.snow_in_hr} in/hr`,
      });
      if (alerts.length >= 5) return alerts;
    }
  }
  return alerts;
}

export function countAlerts(routes) {
  return buildAlerts(routes).length;
}

export default function WeatherAlerts({ routes }) {
  const alerts = buildAlerts(routes);

  return (
    <section className="card overflow-hidden">
      <div className="border-b border-red-100 bg-red-50/80 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-500 text-white">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
              <path d="M12 9v4m0 4h.01M10.3 4.3 2.8 17.2A2 2 0 0 0 4.5 20h15a2 2 0 0 0 1.7-2.8L13.7 4.3a2 2 0 0 0-3.4 0z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <div>
            <h2 className="text-sm font-bold text-primary">Weather Alerts</h2>
            <p className="text-xs text-secondary">
              {alerts.length ? `${alerts.length} active along planned corridors` : 'No elevated alerts on these routes'}
            </p>
          </div>
        </div>
      </div>

      <ul className="divide-y divide-primary/5">
        {alerts.length === 0 ? (
          <li className="px-4 py-6 text-center text-sm text-secondary">All clear for the selected departure window.</li>
        ) : (
          alerts.map((alert) => (
            <li key={alert.id} className="flex items-start gap-3 px-4 py-3">
              <span className={`mt-0.5 rounded-md px-2 py-0.5 text-[10px] font-bold uppercase ${LEVELS[alert.level].badge}`}>
                {LEVELS[alert.level].label}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-primary">{alert.title}</p>
                <p className="text-xs text-secondary">{alert.region}</p>
                <p className="mt-0.5 text-[11px] text-secondary/70">{alert.detail}</p>
              </div>
            </li>
          ))
        )}
      </ul>
    </section>
  );
}
