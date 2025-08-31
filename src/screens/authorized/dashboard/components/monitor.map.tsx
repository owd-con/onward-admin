// dashboard/components/map-panel.tsx
import { Card } from '@/components/ui/card';
import { useOrders } from '@/services/orders/hooks';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { useEffect, useRef } from 'react';
import ReactDOM from 'react-dom/client';
import type { OrderDetail } from '../../details/order/detail';

mapboxgl.accessToken = 'pk.eyJ1IjoiZW52aW9pZCIsImEiOiJja3g0bWx5NjgwN3MwMm9wYXB0cnpxdm43In0.F4GEDaOI0_o6fwWkL2r0lQ';

export default function MapPanel() {
  const { getOrders, getOrdersResult } = useOrders();

  useEffect(() => {
    getOrders({
      limit: 100,
      order_by: '-created_at',
    });
  }, []);

  const isLoading = getOrdersResult.isLoading || getOrdersResult.isFetching;
  const data = getOrdersResult.data?.data || [];

  return (
    <Card className="h-full w-full !shadow-none border border-base-300 flex flex-col">
      <OrderMapPanel data={data} />
    </Card>
  );
}

('use client');

interface Props {
  data: OrderDetail[];
}

export function OrderMapPanel({ data }: Props) {
  const mapContainer = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);

  useEffect(() => {
    if (!mapContainer.current) return;

    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/envioid/cl84ds0fu000r15mmxg7eamsj',
      zoom: 3.3,
      center: [118.005351, -2.325613],
      pitch: 40,
      maxBounds: [
        [94.36405868758938, -11.650356606220004],
        [141.95026998017508, 6.763051702954545],
      ],
    });

    mapRef.current = map;

    map.on('load', () => {
      data.forEach((order, index) => {
        const from: [number, number] = [order.origin.longitude, order.origin.latitude];
        const to: [number, number] = [order.destination.longitude, order.destination.latitude];

        const curvedLine: any = {
          type: 'Feature',
          geometry: {
            type: 'LineString',
            coordinates: getCurve(from, to),
          },
          properties: {
            id: order.id,
            code: order.code,
            origin: order?.origin?.alias_name,
            destination: order?.destination?.alias_name,
          } satisfies PopupOrderProps['data'],
        };

        const id = `route-${index}`;

        map.addSource(id, {
          type: 'geojson',
          data: {
            type: 'FeatureCollection',
            features: [curvedLine],
          },
        });

        map.addLayer({
          id,
          type: 'line',
          source: id,
          layout: {
            'line-join': 'round',
            'line-cap': 'round',
          },
          paint: {
            'line-color': '#0074D9',
            'line-width': 2,
          },
        });

        // Hover popup
        const popup = new mapboxgl.Popup({ closeButton: false, closeOnClick: false });

        map.on('mouseenter', id, (e) => {
          map.getCanvas().style.cursor = 'pointer';
          const props = e.features?.[0]?.properties;
          if (props) {
            const popupNode = document.createElement('div');
            ReactDOM.createRoot(popupNode).render(<PopupOrder data={props as PopupOrderProps['data']} />);

            popup.setLngLat(e.lngLat).setDOMContent(popupNode).addTo(map);
            popup.setLngLat(e.lngLat).addTo(map);
          }
        });

        map.on('mouseleave', id, () => {
          map.getCanvas().style.cursor = '';
          popup.remove();
        });
      });
    });

    return () => {
      map.remove();
    };
  }, [data]);

  return <div ref={mapContainer} className="w-full h-full overflow-hidden" />;
}

interface PopupOrderProps {
  data: {
    id: string;
    code: string;
    origin: string;
    destination: string;
  };
}

function PopupOrder({ data }: PopupOrderProps) {
  return (
    <div className="text-xs space-y-1">
      <div className="font-semibold">{data.code}</div>
      <div>
        <span className="font-medium">From:</span> {data.origin}
      </div>
      <div>
        <span className="font-medium">To:</span> {data.destination}
      </div>
    </div>
  );
}

function getCurve(from: [number, number], to: [number, number]): [number, number][] {
  const line: [number, number][] = [];
  const numPoints = 50;

  for (let i = 0; i <= numPoints; i++) {
    const t = i / numPoints;
    const lat = from[1] + (to[1] - from[1]) * t;
    const lng = from[0] + (to[0] - from[0]) * t + Math.sin(Math.PI * t) * 1.5; // curve offset
    line.push([lng, lat]);
  }

  return line;
}
