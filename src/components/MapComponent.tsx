import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { LatLngBounds } from "leaflet";
import type { GeoDataPoint } from "../types";
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
import L from 'leaflet';
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
	iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapComponentProps {
	data: GeoDataPoint[];
	loading: boolean;
}

const FitBounds: React.FC<{ data: GeoDataPoint[] }> = ({ data }) => {
	const map = useMap();

	React.useEffect(() => {
		if (data.length > 0) {
			const bounds = new LatLngBounds(
				data.map(point => [point.latitude, point.longitude])
			);
			map.fitBounds(bounds, { padding: [20, 20] });
		}
	}, [data, map]);

	return null;
};

export const MapComponent: React.FC<MapComponentProps> = ({ data, loading }) => {
	const [selectedPoint, setSelectedPoint] = useState<GeoDataPoint | null>(null);

	const getMarkerColor = (category: string): string => {
		const colors: Record<string, string> = {

			Environmental:'#10B981',
			Population: '#3B82F6',
			Economic: '#F59E0B',
			Infrastructure: '#EF4444'
		};
		return colors[category] || '#6B7280';
	};

	const createCustomIcon = (point: GeoDataPoint) => {
		const color = getMarkerColor(point.category);
		return L.divIcon({
			html: `<div style="background-color: ${color}; width: 20px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
			className: 'custom-marker',
			iconSize: [20,20],
			iconAnchor: [10, 10]
		});
	};

	if (loading) {
		return (
			<div className="map-loading">
				<div>Loading map data...</div>
			</div>
		);
	}

	return (
		<div className="map-container">
			<MapContainer
				center={[36.7783, -119.4179]}
				zoom={6}
				style={{ height: '100%', width: '100%' }}
			>
				<TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />

				<FitBounds data={data} />

				{data.map((point) => (
					<Marker	
						key={point.id}
						position={[point.latitude, point.longitude]}
						icon={createCustomIcon(point)}
						eventHandlers={{
							click: () => setSelectedPoint(point)
						}}
					>
						<Popup>
							<div style={{ padding: '8px' }}>
								<h4 style = {{ fontWeight: '600', fontSize: '1.125rem', marginBottom: '8px' }}>
									{point.name}
								</h4>
								<div style={{ fontSize: '0.875rem '}}>
									<p style={{ marginBottom: '4px' }}>
										<strong>Category:</strong> {point.category}
									</p>
									<p style={{ marginBottom: '4px' }}>
										<strong>Value:</strong> {point.value}
									</p>
									<p style={{ marginBottom: '4px' }}>
										<strong>Location</strong> {point.latitude.toFixed(4)}, {point.longitude.toFixed(4)}
									</p>
									<p style ={{ marginBottom: '4px' }}>
										<strong>Updated:</strong> {new Date(point.timestamp).toLocaleDateString()}
									</p>
									{point.properties?.description && (
										<p>
											<strong>Description:</strong> {point.properties.description}
										</p>
									)} 
							</div>
						</div>
					</Popup>
				</Marker>
				))}
			</MapContainer>
		</div>
	);
};