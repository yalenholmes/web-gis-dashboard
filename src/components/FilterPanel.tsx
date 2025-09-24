// LEARNING NOTE: This component handles user input for filtering data
// It shows how to handle form inputs in React 
import React from "react";
import type { MapFilters } from "../types";
import { Filter, X } from 'lucide-react';

interface FilterPanelProps {
	filters: Partial<MapFilters>;
	onFiltersChange: (filters: Partial<MapFilters>) => void;
	onClearFilters: () => void;
	dataCount: number;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
	filters,
	onFiltersChange,
	onClearFilters,
	dataCount
}) => {
	const categories = ['All', 'Environmental', 'Population', 'Economic', 'Infrastructure'];

	//LEARNING NOTE: Event handlers update the parent component's state
	const handleCategoryChange = (category: string) => {
		onFiltersChange({
			...filters,
			category: category == 'All' ? undefined : category
		});
	};

	const handleValueRangeChange = (min: number, max: number) => {
		onFiltersChange({
			...filters,
			minValue: min,
			maxValue: max
		});
	};
	
	return (
		<div className="card">
			<div className="filter-header">
				<div className="filter-title">
					<Filter style={{ width: '20px', height: '20px', color: '#3b82f6' }} />
					<h3>Filters</h3>
				</div>
				<button onClick={onClearFilters} className="btn-clear">
					<X style={{ width: '16px', height: '16px' }} />
					Clear
				</button>
			</div>

			<div className="filter-grid">
				{/* Category Filter */}
				<div className="form-group">
					<label className="form-label">Category</label>
					<select 
						value={filters.category || 'All'}
						onChange={(e) => handleCategoryChange(e.target.value)}
						className="form-select"
					>
						{categories.map(category => (
							<option key={category} value={category}>
								{category}
							</option>
						))}
					</select>
				</div>

				{/* Min Value Filter */}
				<div className="form-group">
					<label className="form-label">Min Value</label>
					<input
						type="number"
						value={filters.minValue || ''}
						onChange={(e) => handleValueRangeChange(
							parseInt(e.target.value) || 0,
							filters.maxValue || 1000
						)}
						placeholder="0"
						className="form-input"
					/>
				</div>

				{/* Max Value Filter */}
				<div className="form-group">
					<label className="form-label">Max Value</label>
					<input
						type="number"
						value={filters.maxValue || ''}
						onChange={(e) => handleValueRangeChange(
							filters.minValue || 0,
							parseInt(e.target.value) || 1000,
						)}
						placeholder="1000"
						className="form-input"
					/>
			</div>
		</div>

		<div style={{ marginTop: '1rem', fontSize: '0.875rem', color: '#6b7280' }}>
			Showing {dataCount} data points
		</div>
	</div>
	);
};