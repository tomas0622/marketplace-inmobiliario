'use client';

import { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

interface Property {
  id: string;
  title: string;
  price: number;
  lat: number;
  lng: number;
  type: string;
  isApproximateLocation?: boolean;
}

interface PropertyMapProps {
  properties: Property[];
}

export default function PropertyMap({ properties }: PropertyMapProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);

  useEffect(() => {
    if (map.current) return; // initialize map only once
    if (!mapContainer.current) return;

    const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
    if (!token) {
      console.warn('Mapbox token not found. Set NEXT_PUBLIC_MAPBOX_TOKEN in apps/web/.env.local');
      return;
    }

    mapboxgl.accessToken = token;

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/light-v11',
      center: [-75.56, 6.25], // lng, lat (Medellín, Colombia)
      zoom: 5,
    });

    // Add navigation controls
    map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');

    map.current.on('load', () => {
      map.current?.resize();
    });

    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!map.current) return;

    // Add markers for each property
    const markers = properties.map((property) => {
      if (!property.lat || !property.lng) return null;

      // Create popup
      const popup = new mapboxgl.Popup({ offset: 25 }).setHTML(
        `<div style="color: black; font-family: sans-serif; padding: 5px;">
          <h3 style="margin: 0 0 5px 0; font-weight: bold; font-size: 14px;">${property.title}</h3>
          <p style="margin: 0; color: #666;">$${property.price.toLocaleString('es-CO')}</p>
          ${property.isApproximateLocation ? '<p style="margin: 4px 0 0 0; font-size: 11px; color: #888;">📍 Ubicación aproximada</p>' : ''}
        </div>`,
      );

      // Si es ubicación aproximada, creamos un marcador personalizado (círculo)
      if (property.isApproximateLocation) {
        const el = document.createElement('div');
        el.className =
          'w-16 h-16 bg-blue-500/20 border-2 border-blue-500/40 rounded-full flex items-center justify-center animate-pulse';

        const innerDot = document.createElement('div');
        innerDot.className = 'w-3 h-3 bg-blue-600 rounded-full shadow-md';
        el.appendChild(innerDot);

        return new mapboxgl.Marker({ element: el })
          .setLngLat([property.lng, property.lat])
          .setPopup(popup)
          .addTo(map.current!);
      }

      // Marcador por defecto (pin exacto)
      return new mapboxgl.Marker({ color: '#3b82f6' }) // blue-500
        .setLngLat([property.lng, property.lat])
        .setPopup(popup)
        .addTo(map.current!);
    });

    return () => {
      // Cleanup markers
      markers.forEach((marker) => marker?.remove());
    };
  }, [JSON.stringify(properties)]);

  return (
    <div className="w-full h-[400px] rounded-2xl border border-gray-200 overflow-hidden relative bg-slate-100 flex items-center justify-center">
      {!process.env.NEXT_PUBLIC_MAPBOX_TOKEN && (
        <div className="text-center p-6 text-slate-500 z-10">
          <p className="font-medium text-slate-700 mb-2">Mapa no disponible</p>
          <p className="text-sm">
            Falta el token de Mapbox. Si ya lo agregaste, por favor reinicia el servidor (npm run
            dev).
          </p>
        </div>
      )}
      <div ref={mapContainer} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
