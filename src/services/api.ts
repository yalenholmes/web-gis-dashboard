// LEARNING NOTE: This file handles all our data fetching
// We're simulating a real API but could easily connect to a real one
import axios from  'axios';
import type { GeoDataPoint, APIResponse, MapFilters } from '../types';

// Create axios instance with default settings
const API_BASE_URL = 'https://api.example.com'; // This would be a real API URL

class GeoDataService {
	private api = axios.create({
		baseURL: API_BASE_URL,
		timeout: 10000,                    // 10 second timeout
		headers: {
			'Content-Type': 'application/json',
		},
	});

	// LEARNING NOTE: This function creates fake data for out demo
	// In a real app, this would come from a database 
		private generateMockData(): GeoDataPoint[] {
		const categories = ['Environmental', 'Population', 'Economic', 'Infrastructure'];
		const locations= [
			{ name: 'Los Angeles', lat: 34.0522, lng: -118.2437 },
      { name: 'San Francisco', lat: 37.7749, lng: -122.4194 },
      { name: 'San Diego', lat: 32.7157, lng: -117.1611 },
      { name: 'Sacramento', lat: 38.5816, lng: -121.4944 },
      { name: 'Fresno', lat: 36.7378, lng: -119.7871 },
      { name: 'Long Beach', lat: 33.7701, lng: -118.1937 },
      { name: 'Oakland', lat: 37.8044, lng: -122.2711 },
      { name: 'Bakersfield', lat: 35.3733, lng: -119.0187 },
			{ name: 'Redlands', lat: 34.05557, lng: -117.18254},
		];

		return locations.map((location, index) => ({
			id: `point-${index + 1}`,
			name: location.name,
			// Add small random variation to coordinates
			latitude: location.lat + (Math.random() - 0.5) * 0.1,
			longitude: location.lng +(Math.random() - 0.5) * 0.1,
			value: Math.round(Math.random() * 1000) + 50,
			category: categories[Math.floor(Math.random() * categories.length)],
			timestamp: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
			properties: {
				description: `Data point for ${location.name}`,
				source: 'Mock Data Generator',
				accuracy: Math.round(Math.random() * 100) + '%'
			}
		}));
	}

	// LEARNING NOTE: async/await makes working with promises easier
	// This function simulates fetching data from a server
	async fetchGeoData(filters?: Partial<MapFilters>): Promise<APIResponse<GeoDataPoint[]>>  {
		try {
			// Simulate network delay (real APIs take time)
			await new Promise(resolve => setTimeout(resolve, 800));

			let data = this.generateMockData();

			// Apply filters if provided 
			if (filters) {
				if (filters.category && filters.category !== 'All') {
					data = data.filter(point => point.category == filters.category);
				}
				if (filters.minValue !== undefined) {
					data = data.filter(point => point.value >= filters.minValue);
				}
				if (filters.maxValue !== undefined) {
					data = data.filter(point => point.value <= filters.maxValue);
				}
			}

			return {
				data,
				status: 'success',
				total: data.length
			};
		} catch (error) {
			console.error('API Error:', error);
			return {
				data: [],
				status: 'error',
				message: 'Failed to fetch geographic data'
			};
		}
	}

	// Function to get a specific data point by ID
	async fetchDataPoint(id: string): Promise<APIResponse<GeoDataPoint | null>> {
		try {
			await new Promise(resolve => setTimeout(resolve, 300));
			const allData = this.generateMockData();
			const dataPoint = allData.find(point => point.id == id);

			return {
				data: dataPoint || null,
				status: dataPoint ? 'success' : 'error',
				message: dataPoint ? undefined : 'Data point not found'
			};
		} catch (error) {
			return {
				data: null,
				status: 'error',
				message: 'Failed to fetch data point'
			};
		}
	}
}

// Export a single instance that can be used througout the app
export const geoDataService = new GeoDataService();