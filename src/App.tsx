import React from 'react';
import { MapComponent } from './components/MapComponent';
import { FilterPanel } from './components/FilterPanel';
import { DataTable } from './components/DataTable';
import { useGeoData } from './hooks/useGeoData';
import { MapPin, Database, Activity } from 'lucide-react';

const App: React.FC = () => {
  const { data, loading, error, filters, updateFilters, clearFilters } = useGeoData();

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header>
        <div className="header-content">
          <div className="header-title">
            <MapPin style={{ width: '32px', height: '32px', color: '#3282f6' }} />
            <h1>Web GIS Dashboard</h1>
          </div>
          <div className="header-stats">
          <div className="stat-item">
            <Database style={{ width: '16px', height: '16px' }} />
            <span>{data.length} Points</span>
          </div>
          <div className="stat-item">
            <Activity style={{ width: '16px', height: '16px' }} />
            <span style={{ color: loading ? '#d97706' : '#059669' }}>
              {loading ? 'Loading...' : 'Live'}
            </span>
          </div>
        </div>
      </div>
    </header>
    
    <main>
      {/* Error State */}
      {error && (
        <div className="error-banner">
          <div className="error-text">
            <strong>Error:</strong> {error}
          </div>
        </div>
      )}

      {/* Filters */}
      <FilterPanel
        filters={filters}
        onFiltersChange={updateFilters}
        onClearFilters={clearFilters}
        dataCount={data.length}
      />

      {/* Map Section */}
      <div className="mb-8">
        <h2 className="section-header">Geographic Visualization</h2>
        <MapComponent data={data} loading={loading} />
      </div>

      {/* Data Table Section */}
      <div>
        <h2 className="section-header">Data Explorer</h2>
        <DataTable data={data} loading={loading} />
      </div>
    </main>

    {/* Footer */}
    <footer>
      <div className="footer-content">
        <p>Built with React, TypeScript, and Leaflet by <strong>Yalen Holmes</strong></p>
        <p style={{ fontSize: '0.875rem', marginTop: '0.5rem', opacity: 0.8 }}>
          Demonstrating modern web GIS capabilities and interactive data visualization
        </p>
      </div>
    </footer>
    </div>
  );
};

export default App;
