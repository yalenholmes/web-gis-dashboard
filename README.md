# Web GIS Dashboard

A modern, interactive web application for visualizing and exploring geographic data with real-time filtering capabilities. Built with React, TypeScript, and Leaflet for optimal performance and user experience.

## 🚀 Features

- **Interactive Mapping**: Dynamic map visualization with custom markers and popups
- **Real-time Data**: RESTful API integration with asynchronous data fetching
- **Advanced Filtering**: Category-based filtering with value range controls
- **Data Explorer**: Sortable, searchable data table with comprehensive details
- **Responsive Design**: Cross-browser compatible with mobile-first approach
- **TypeScript Integration**: Type-safe development with comprehensive interfaces
- **Modern Architecture**: Clean separation of concerns with custom hooks and services

## 🛠 Tech Stack

- **Frontend**: React 18, TypeScript 5.2
- **Mapping**: Leaflet, React-Leaflet
- **Styling**: CSS
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Build Tool**: Vite

## 📦 Installation

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Setup
```bash
# Clone the repository
git clone https://github.com/yalenholmes/web-gis-dashboard.git
cd web-gis-dashboard

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 🏗 Project Structure

```
src/
├── components/             # React components
│   ├── MapComponent.tsx    # Interactive map with markers
│   ├── FilterPanel.tsx     # Data filtering controls
│   └── DataTable.tsx       # Sortable data table
├── hooks/                  # Custom React hooks
│   └── useGeoData.ts       # Data fetching and state management
├── services/               # API and data services
│   └── api.ts              # RESTful API integration
├── types/                  # TypeScript type definitions
│   └── index.ts            # Core data interfaces
├── App.tsx                 # Main application component
└── main.tsx                # Application entry point
```

## 👨‍💻 Author

**Yalen Holmes**
- LinkedIn: [linkedin.com/in/yalenholmes](https://linkedin.com/in/yalenholmes)
- GitHub: [github.com/yalenholmes](https://github.com/yalenholmes)

---

Built with ❤️ for modern web GIS applications
