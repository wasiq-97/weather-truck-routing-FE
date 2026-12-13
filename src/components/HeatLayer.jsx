import { useEffect, useRef } from 'react';
import { useMap } from 'react-leaflet';
import L from '../leafletSetup';
import 'leaflet.heat';
import { HEAT_GRADIENT } from '../constants';

// Keep the blobs about 20 km wide on the ground at any zoom so the corridor reads as one band.
function radiusForZoom(map) {
  const metersPerPixel = (156543 * Math.cos((map.getCenter().lat * Math.PI) / 180)) / 2 ** map.getZoom();
  return Math.min(90, Math.max(12, 20000 / metersPerPixel));
}

/** points: [[lat, lon, intensity 0-1], ...]. Updating points redraws without recreating the layer. */
export default function HeatLayer({ points }) {
  const map = useMap();
  const layerRef = useRef(null);

  useEffect(() => {
    const layer = L.heatLayer([], { radius: 30, blur: 25, max: 1, minOpacity: 0.35, gradient: HEAT_GRADIENT });
    layer.addTo(map);
    layerRef.current = layer;

    const resize = () => layer.setOptions({ radius: radiusForZoom(map) });
    resize();
    map.on('zoomend', resize);
    return () => {
      map.off('zoomend', resize);
      map.removeLayer(layer);
    };
  }, [map]);

  useEffect(() => {
    layerRef.current?.setLatLngs(points);
  }, [points]);

  return null;
}
