import { useEffect } from 'react';
import { CircleMarker, MapContainer, Pane, Polyline, Popup, TileLayer, Tooltip, useMap } from 'react-leaflet';
import { LEVELS } from '../constants';
import { formatTime } from '../format';
import HeatLayer from './HeatLayer';

function FitBounds({ routes }) {
  const map = useMap();
  useEffect(() => {
    if (routes.length) map.fitBounds(routes.flatMap((r) => r.geometry), { padding: [40, 40] });
  }, [routes, map]);
  return null;
}

export default function RouteMap({ trip, routes, selectedId, onSelect, heatPoints, showHeat }) {
  const selected = routes.find((r) => r.id === selectedId);
  // Draw the selected route last so it sits on top of the others.
  const drawOrder = [...routes.filter((r) => r.id !== selectedId), ...(selected ? [selected] : [])];

  return (
    <MapContainer center={[39.5, -98.35]} zoom={4} className="h-full w-full">
      <TileLayer attribution="&copy; OpenStreetMap contributors" url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <FitBounds routes={routes} />
      {showHeat && heatPoints.length > 0 && <HeatLayer points={heatPoints} />}

      {/* A dedicated pane keeps routes above the heatmap canvas. */}
      <Pane name="routes" style={{ zIndex: 450 }}>
        {drawOrder.map((route) => (
          <Polyline
            key={route.id}
            positions={route.geometry}
            pathOptions={{ color: route.color, weight: route.id === selectedId ? 6 : 4, opacity: route.id === selectedId ? 0.95 : 0.55 }}
            eventHandlers={{ click: () => onSelect(route.id) }}
          >
            <Tooltip sticky>{route.name}{route.recommended ? ' (recommended)' : ''}</Tooltip>
          </Polyline>
        ))}

        {selected?.checkpoints.map((cp) => (
          <CircleMarker
            key={cp.mile}
            center={[cp.lat, cp.lon]}
            radius={7}
            pathOptions={{ color: '#fff', weight: 2, fillColor: LEVELS[cp.level].color, fillOpacity: 1 }}
          >
            <Popup>
              <strong>Mile {cp.mile}</strong> · {LEVELS[cp.level].label}
              {cp.driver && ` (${cp.driver})`}
              <br />ETA {formatTime(cp.eta)}
              <br />Wind {cp.wind_mph} mph · Rain {cp.rain_in_hr} in/hr · Snow {cp.snow_in_hr} in/hr
            </Popup>
          </CircleMarker>
        ))}

        {trip && [['Start', trip.origin], ['End', trip.destination]].map(([name, place]) => (
          <CircleMarker key={name} center={[place.lat, place.lon]} radius={9} pathOptions={{ color: '#fff', weight: 3, fillColor: '#242B35', fillOpacity: 1 }}>
            <Tooltip permanent direction="top" offset={[0, -8]}>{name}: {place.label}</Tooltip>
          </CircleMarker>
        ))}
      </Pane>
    </MapContainer>
  );
}
