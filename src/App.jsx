import { useMemo, useState } from 'react';
import { planTrip } from './api';
import CheckpointTable from './components/CheckpointTable';
import HeatmapControls from './components/HeatmapControls';
import RouteList from './components/RouteList';
import RouteMap from './components/RouteMap';
import TopBar from './components/TopBar';
import TripForm from './components/TripForm';
import WeatherAlerts, { countAlerts } from './components/WeatherAlerts';
import { HEAT_INTENSITY, ROUTE_COLORS } from './constants';

export default function App() {
  const [trip, setTrip] = useState(null);
  const [selectedId, setSelectedId] = useState(null);
  const [hour, setHour] = useState(0);
  const [showHeat, setShowHeat] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(payload) {
    setLoading(true);
    setError('');
    try {
      const data = await planTrip(payload);
      setTrip(data);
      setSelectedId(data.recommended_route_id);
      setHour(0);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const routes = useMemo(
    () => (trip ? trip.routes.map((route, i) => ({ ...route, color: ROUTE_COLORS[i % ROUTE_COLORS.length] })) : []),
    [trip],
  );

  // Recomputed per slider step; cheap because the backend already sent all 49 hours.
  const heatPoints = useMemo(
    () => (trip ? trip.heatmap.points.map((p) => [p.lat, p.lon, HEAT_INTENSITY[p.levels[hour]]]) : []),
    [trip, hour],
  );

  const selected = routes.find((route) => route.id === selectedId);
  const alertCount = trip ? countAlerts(routes) : 0;
  const summary = trip
    ? {
        routes: routes.length,
        alerts: alertCount,
        safest: routes.filter((r) => r.recommended).length || 1,
      }
    : null;

  return (
    <div className="flex h-full flex-col overflow-hidden bg-surface">
      <TopBar />

      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto grid max-w-[1600px] gap-4 p-4 lg:grid-cols-[22rem_minmax(0,1fr)] xl:grid-cols-[24rem_minmax(0,1fr)]">
          <div className="space-y-4 lg:sticky lg:top-4 lg:self-start">
            <TripForm onSubmit={handleSubmit} loading={loading} summary={summary} />
            {error ? (
              <p role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-3.5 text-sm font-medium text-red-800">
                {error}
              </p>
            ) : null}
          </div>

          <div className="space-y-4">
            <section className="card relative overflow-hidden" style={{ minHeight: '22rem', height: 'min(52vh, 34rem)' }}>
              <RouteMap
                trip={trip}
                routes={routes}
                selectedId={selectedId}
                onSelect={setSelectedId}
                heatPoints={heatPoints}
                showHeat={showHeat}
              />
              {trip ? (
                <HeatmapControls
                  departure={trip.departure}
                  hour={hour}
                  maxHour={trip.heatmap.hours}
                  showHeat={showHeat}
                  onHourChange={setHour}
                  onToggle={setShowHeat}
                />
              ) : (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-gradient-to-br from-cream/40 via-transparent to-primary/5">
                  <div className="rounded-2xl border border-primary/8 bg-white/90 px-5 py-4 text-center shadow-card backdrop-blur">
                    <p className="text-sm font-bold text-primary">Plan a trip to see the map</p>
                    <p className="mt-1 text-xs text-secondary">Routes and weather risk will appear here.</p>
                  </div>
                </div>
              )}
            </section>

            {trip ? (
              <>
                <RouteList routes={routes} selectedId={selectedId} onSelect={setSelectedId} />
                <div className="grid gap-4 xl:grid-cols-2">
                  <WeatherAlerts routes={routes} />
                  {selected ? <CheckpointTable route={selected} /> : null}
                </div>
              </>
            ) : (
              <section className="card bg-cream/40 p-6 text-center sm:p-10">
                <p className="text-lg font-extrabold text-primary">Compare safer corridors in seconds</p>
                <p className="mx-auto mt-2 max-w-md text-sm text-secondary">
                  Enter an origin and destination to evaluate three routes against wind, rain, and snow at your arrival times.
                </p>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
