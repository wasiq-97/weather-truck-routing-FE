import { useState } from 'react';
import { CHECKPOINT_INTERVALS } from '../constants';
import LocationInput from './LocationInput';

// Default to the next full hour, formatted for <input type="datetime-local"> (local time).
function defaultDeparture() {
  const date = new Date(Date.now() + 3600 * 1000);
  date.setMinutes(0, 0, 0);
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 16);
}

export default function TripForm({ onSubmit, loading, summary }) {
  const [form, setForm] = useState({
    origin: null,
    destination: null,
    departure: defaultDeparture(),
    load_weight_lb: 40000,
    interval_miles: 25,
  });
  const [swapKey, setSwapKey] = useState(0);

  const update = (field) => (event) => setForm({ ...form, [field]: event.target.value });

  function swapEnds() {
    setForm((prev) => ({
      ...prev,
      origin: prev.destination,
      destination: prev.origin,
    }));
    setSwapKey((key) => key + 1);
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({
      origin: form.origin,
      destination: form.destination,
      departure: new Date(form.departure).toISOString(),
      load_weight_lb: Number(form.load_weight_lb),
      interval_miles: Number(form.interval_miles),
    });
  }

  const [datePart, timePart] = form.departure.split('T');

  return (
    <form onSubmit={handleSubmit} className="card space-y-4 p-5">
      <div>
        <h2 className="text-base font-bold text-primary">Weather-aware route planner</h2>
        <p className="mt-0.5 text-xs text-secondary">Compare wind, rain and snow along every mile.</p>
      </div>

      <div className="relative space-y-3">
        <LocationInput
          key={`origin-${swapKey}`}
          label="Origin"
          placeholder="Start typing a city or address"
          selected={form.origin}
          onSelect={(place) => setForm({ ...form, origin: place })}
        />
        <button
          type="button"
          onClick={swapEnds}
          aria-label="Swap origin and destination"
          className="absolute right-3 top-[4.6rem] z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-primary/10 bg-white text-secondary shadow-soft transition hover:border-accent/40 hover:text-accent"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5">
            <path d="M7 7h11M7 7l3-3M7 7l3 3M17 17H6M17 17l-3-3M17 17l-3 3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <LocationInput
          key={`destination-${swapKey}`}
          label="Destination"
          placeholder="Start typing a city or address"
          selected={form.destination}
          onSelect={(place) => setForm({ ...form, destination: place })}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <label className="block">
          <span className="label-text">Departure</span>
          <input
            required
            type="date"
            className="input-field"
            value={datePart}
            onChange={(e) => setForm({ ...form, departure: `${e.target.value}T${timePart || '08:00'}` })}
          />
        </label>
        <label className="block">
          <span className="label-text">Time</span>
          <input
            required
            type="time"
            className="input-field"
            value={timePart || ''}
            onChange={(e) => setForm({ ...form, departure: `${datePart}T${e.target.value}` })}
          />
        </label>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <label className="block">
          <span className="label-text">Truck load (lb)</span>
          <input
            required
            type="number"
            min="0"
            max="120000"
            step="500"
            className="input-field"
            value={form.load_weight_lb}
            onChange={update('load_weight_lb')}
          />
        </label>
        <label className="block">
          <span className="label-text">Checkpoint every</span>
          <select className="input-field" value={form.interval_miles} onChange={update('interval_miles')}>
            {CHECKPOINT_INTERVALS.map((miles) => (
              <option key={miles} value={miles}>
                {miles} miles
              </option>
            ))}
          </select>
        </label>
      </div>

      <button type="submit" disabled={loading || !form.origin || !form.destination} className="btn-accent">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="h-4 w-4">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
        </svg>
        {loading ? 'Checking weather along 3 routes…' : 'Find Safest Route'}
      </button>

      {summary ? (
        <div className="grid grid-cols-3 gap-2 border-t border-primary/5 pt-4">
          {[
            { label: 'Routes', value: summary.routes, tone: 'bg-surface text-primary' },
            { label: 'Weather Alerts', value: summary.alerts, tone: 'bg-red-50 text-red-700' },
            { label: 'Safest Route', value: summary.safest, tone: 'bg-emerald-50 text-emerald-700' },
          ].map((stat) => (
            <div key={stat.label} className={`rounded-xl px-2.5 py-2.5 text-center ${stat.tone}`}>
              <p className="text-lg font-extrabold leading-none">{stat.value}</p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide opacity-70">{stat.label}</p>
            </div>
          ))}
        </div>
      ) : null}
    </form>
  );
}
