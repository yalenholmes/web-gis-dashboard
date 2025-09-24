// LEARNING NOTE: TypeScript interfaces help us define what our data looks like
// This makes our code safer and easier to understand

export 	interface GeoDataPoint {
	id: string;                 // Unique identifier for each data point
	name: string;               // Display name (like "Los Angeles")
	latitude: number;           // GPS coordinates - north/south position
	longitude: number;          // GPS coordinates - east/west position
	value: number;              // Some metric we're measuring
	category: string;           // Type of data (Environmental, Population, etc.)
	timestamp: string;          // When this data was recorded
	properties?: Record<string, any>; // Optional extra information
}

// This interface defines what our API repsonses look like 

export interface APIResponse<T> {
	data: T;                    // The actual data (could be array, object, etc.)
	status: 'success' | 'error';// Did the request work?
	message?: string;           // Optional error message
	total?: number;             // How many items total
}

// This interface defines what filter options users can choose 

export interface MapFilters {
	category: string;           // Filter by data category
	minValue: number;           // Minimum value to show
	maxValue: number;           // Maximum value to show
	dateRange: {                // Date range filter
		start: string;
		end: string;
	};
}