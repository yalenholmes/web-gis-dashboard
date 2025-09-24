import React, { useState, useMemo } from "react";
import type { GeoDataPoint } from "../types";
import { ChevronUp, ChevronDown, Search } from 'lucide-react';

interface DataTableProps {
	data: GeoDataPoint[];
	loading: boolean;
}

type SortField = keyof GeoDataPoint;
type SortDirection = 'asc' | 'desc';

export const DataTable: React.FC<DataTableProps> = ({ data, loading }) => {
	const [sortField, setSortField] = useState<SortField>('name');
	const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
	const [searchTerm, setSearchTerm] = useState('');

	const filteredAndSortedData = useMemo(() => {
		let filtered = data;
		
		if (searchTerm) {
			filtered = data.filter(point =>
				point.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
				point.category.toLowerCase().includes(searchTerm.toLowerCase())
			);
		}

		return filtered.sort((a, b) => {
			let aValue = a[sortField];
			let bValue = b[sortField];

			if (typeof aValue == 'string') {
				aValue = aValue.toLowerCase();
				bValue = (bValue as string).toLowerCase();
			}

			if (aValue < bValue) return sortDirection == 'asc' ? -1 : 1;
			if (aValue > bValue) return sortDirection == 'asc' ? 1 : -1;
			return 0;
		});
	}, [data, searchTerm, sortField, sortDirection]);

	const handleSort = (field: SortField) => {
		if (sortField == field) {
			setSortDirection(sortDirection == 'asc' ? 'desc' : 'asc');
		} else {
			setSortField(field);
			setSortDirection('asc');
		}
	};

	const SortIcon: React.FC<{ field: SortField }> = ({ field }) => {
		if (sortField !== field) return null;
		return sortDirection == 'asc' ?
			<ChevronUp style={{ width: '16px', height: '16px' }} /> :
			<ChevronDown style={{ width: '16px', height: '16px' }} />;
	};

	const getCategoryBadgeClass = (category: string) => {
		const  baseClass = 'badge ';
		switch (category) {
			case 'Environmental': return baseClass + 'badge-environmental';
			case 'Population': return baseClass + 'badge-population';
			case 'Economic': return baseClass + 'badge-economic';
			case 'Infrastructure': return baseClass + 'badge-infrastructure';
			default: return baseClass + 'badge-environmental';
		}
	};

	if (loading) {
		return (
			<div className="card">
				<div className="text-center">Loading data table...</div>
			</div>
		);
	}

	return (
		<div className="table-container">
			<div className="table-header">
				<div className="table-header-content">
					<h3>Data Points</h3>
					<div className="search-container">
						<search className="search-icon" />
						<input
							type="text"
							placeholder="Search by name or category..."
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
							className="search-input"
							/>
					</div>
				</div>
			</div>

			<div style={{ overflowX: 'auto' }}>
				<table className="table">
					<thead>
						<tr>
							{[
								{field: 'name' as SortField, label: 'Name' },
								{field: 'category' as SortField, label: 'Category' },
								{field: 'value' as SortField, label: 'Value' },
								{field: 'latitude' as SortField, label: 'Latitude' },
								{field: 'longitude' as SortField, label: 'Longitude' },
								{field: 'timestamp' as SortField, label: 'Last Updated' }
							].map(({ field, label }) =>(
								<th key={field} onClick={() => handleSort(field)}>
									<div className="flex items-center gap-2">
										{label}
										<SortIcon field={field} />
									</div>
								</th>
							))}
						</tr>
					</thead>
					<tbody>
						{filteredAndSortedData.map((point) => (
							<tr key={point.id}>
								<td>
									<span className={getCategoryBadgeClass(point.category)}>
										{point.category}
									</span>
								</td>
								<td>{point.value.toLocaleString()}</td>
								<td>{point.latitude.toFixed(4)}</td>
								<td>{point.longitude.toFixed(4)}</td>
								<td>{new Date(point.timestamp).toLocaleDateString()}</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>

			{filteredAndSortedData.length == 0 && (
				<div className="text-center py-8">
					No data points found matching your criteria.
				</div>
			)}
		</div>
	);
};