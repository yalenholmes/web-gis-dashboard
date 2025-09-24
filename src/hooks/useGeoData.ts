//LEARNING NOTE: Custom hooks let us reuse logic across components
// This hook manages all our data fetching and state

import { useState, useEffect, useCallback } from "react";
import type { GeoDataPoint, MapFilters  } from "../types";
import { geoDataService  } from "../services/api";

export const useGeoData = (initialFilters?: Partial<MapFilters>) => {
	// State variables to track our data and loading status
	const [data, setData] = useState<GeoDataPoint[]>([]);
	const [loading, setLoading] = useState<boolean>(true);
	const [error, setError] = useState<string | null>(null);
	const [filters, setFilters] = useState<Partial<MapFilters>>(initialFilters || {});

	// LEARNING NOTE: useCallback prevents unnecessary re-renders
	// This function fetches data whenever filters change
	const fetchData = useCallback(async () => {
		setLoading(true);
		setError(null);

		try {
			const response = await geoDataService.fetchGeoData(filters);

			if (response.status == 'success') {
				setData(response.data);
			} else {
				setError(response.message || 'Failed to fetch data');
				setData([]);
			}
		} catch (err) {
			setError('Network error occured');
			setData([]);
		} finally {
			setLoading(false);
		}
	}, [filters]); // This function depends on filters

	// LEARNING NOTE: useEffect runs side effects when dependencies change
	// When filters change, we fetch new data
	useEffect(() => {
		fetchData();
	}, [fetchData]);

	// Functions to update filters
	const updateFilters = useCallback((newFilters: Partial<MapFilters>) => {
		setFilters(prev => ({ ...prev, ...newFilters }));
	}, []);

	const clearFilters = useCallback(() => {
		setFilters({});
	}, []);

	//Return everyhting the component needs
	return {
		data,
		loading,
		error,
		filters,
		updateFilters,
		clearFilters,
		refetch: fetchData
	};
};