import { LEVELS } from '../constants';

// Segmented bar: width of each colour = share of the route's miles at that risk level.
export default function RiskBar({ milesByLevel, score }) {
  const total = milesByLevel.reduce((sum, miles) => sum + miles, 0) || 1;
  const riskScore = score ?? Math.round(
    milesByLevel.reduce((sum, miles, level) => sum + miles * level, 0) / total * 25,
  );
  const barColor =
    riskScore < 30 ? 'bg-emerald-500' : riskScore < 55 ? 'bg-accent' : 'bg-red-500';

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-xs">
        <span className="font-semibold text-secondary">Weather Risk Score</span>
        <span className="font-bold text-primary">{riskScore}/100</span>
      </div>
      <div
        className="h-2 w-full overflow-hidden rounded-full bg-primary/8"
        role="img"
        aria-label={`Risk score ${riskScore} out of 100`}
      >
        <div
          className={`h-full rounded-full transition-all ${barColor}`}
          style={{ width: `${Math.min(riskScore, 100)}%` }}
        />
      </div>
      <div className="mt-2 flex h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
        {milesByLevel.map((miles, level) =>
          miles > 0 ? (
            <div
              key={level}
              title={`${LEVELS[level].label}: ${miles} mi`}
              style={{ width: `${(miles / total) * 100}%`, background: LEVELS[level].color }}
            />
          ) : null,
        )}
      </div>
    </div>
  );
}
