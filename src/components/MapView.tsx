import { useEffect, useRef } from 'react';
import type { Shop } from '@/lib/mockData';

declare const L: any;

type LatLng = { lat: number; lng: number };

type Props = {
  shops: (Shop & { distance?: number })[];
  center: LatLng;
};

export default function MapView({ shops, center }: Props) {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const leafletMapRef = useRef<any>(null);

  useEffect(() => {
    if (!mapRef.current || typeof L === 'undefined') return;

    if (!leafletMapRef.current) {
      leafletMapRef.current = L.map(mapRef.current, {
        center: [center.lat, center.lng],
        zoom: 14,
        zoomControl: true,
      });
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(leafletMapRef.current);
    } else {
      leafletMapRef.current.setView([center.lat, center.lng], 14);
    }

    const layerGroup = L.layerGroup().addTo(leafletMapRef.current);

    L.marker([center.lat, center.lng], {
      title: 'You are here',
    })
      .bindPopup('<b>Your location</b>')
      .addTo(layerGroup);

    shops.forEach((s) => {
      const popup = `${s.name}<br/>${s.category} • ⭐ ${s.rating}`;
      L.marker([s.lat, s.lng], { title: s.name }).bindPopup(popup).addTo(layerGroup);
    });

    return () => {
      if (leafletMapRef.current && layerGroup) {
        leafletMapRef.current.removeLayer(layerGroup);
      }
    };
  }, [shops, center]);

  return (
    <div className="h-96 rounded-xl overflow-hidden border">
      <div ref={mapRef} className="w-full h-full" />
    </div>
  );
}
