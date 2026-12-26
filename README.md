# 🌍 UrbanHeat AI — Urban Heat Mitigation Dashboard

An AI-powered urban intelligence platform designed to analyze urban heat patterns, identify potential heat hotspots, and support data-driven urban heat mitigation strategies using satellite imagery and geospatial analysis.

**Built for ISRO Hackathon 2026**

---

## 📌 Overview

Urbanization, declining vegetation, and rapid infrastructure development contribute to rising urban temperatures and the Urban Heat Island (UHI) effect.

**UrbanHeat AI** aims to address this challenge by leveraging satellite-derived geospatial data to identify heat-vulnerable regions and provide actionable insights for urban planning.

The project focuses on Bhubaneswar, Odisha, as its initial study area.

## ✨ Key Features

- 🛰️ **Satellite Data Analysis:** Uses satellite-derived Land Surface Temperature (LST) and vegetation indices.
- 🌡️ **Heat Hotspot Detection:** Identifies areas experiencing elevated surface temperatures.
- 🌱 **Vegetation Analysis:** Uses NDVI (Normalized Difference Vegetation Index) to understand vegetation distribution.
- 🗺️ **Interactive Heatmap:** Visualizes geographical heat patterns through an interactive map.
- 📊 **Urban Heat Dashboard:** Displays analytical results and important environmental indicators.
- 💡 **Mitigation Insights:** Supports identification of areas that may benefit from urban greening and other heat mitigation strategies.

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- JavaScript
- React Leaflet
- Leaflet

### Backend
- Python
- FastAPI
- NumPy
- Rasterio
- Uvicorn

### Geospatial Analysis
- Google Earth Engine
- Landsat Satellite Imagery
- NDVI
- Land Surface Temperature (LST)

## 📂 Project Structure

```text
UrbanHeat-AI/
│
├── Backend/
│   ├── data/
│   │   ├── Bhubaneswar_Hotspots.tif
│   │   ├── Bhubaneswar_LST.tif
│   │   └── Bhubaneswar_NDVI.tif
│   │
│   └── main.py
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── Components/
│   │   │   ├── CityPriority.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Features.jsx
│   │   │   ├── HeatMap.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── MitigationInsights.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── Sidebar.jsx
│   │   │
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/Safiya-Parveen/Urban_Heat_Mitigation.git
```

```bash
cd Urban_Heat_Mitigation
```

### 2. Run the Frontend

Navigate to the frontend directory:

```bash
cd Frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### 3. Run the Backend

Open another terminal and navigate to the backend directory:

```bash
cd Backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install the backend dependencies:

```bash
pip install fastapi uvicorn numpy rasterio
```

Start the FastAPI server:

```bash
uvicorn main:app --reload
```

The backend should be accessible at:

```text
http://127.0.0.1:8000
```

API documentation (if enabled):

```text
http://127.0.0.1:8000/docs
```

## 📊 Initial Analysis — Bhubaneswar

An initial satellite-based analysis produced the following results:

| Parameter | Result |
|---|---:|
| Study Area | 698.41 km² |
| Mean Land Surface Temperature | 36.06°C |
| Mean Hotspot Temperature | 38.74°C |
| Potential Hotspot Area | 85.72 km² |
| Hotspot Coverage | 12.27% |
| Mean Hotspot NDVI | 0.342 |

These values represent one analysis run and are not live measurements.

## 🛰️ Geospatial Methodology

The project uses satellite-derived environmental indicators:

**1. Land Surface Temperature (LST)**

Used to estimate the Earth's surface temperature and identify relatively hotter urban regions.

**2. Normalized Difference Vegetation Index (NDVI)**

Used to assess vegetation density and understand the relationship between vegetation cover and surface temperature.

**3. Hotspot Classification**

Combines temperature and vegetation indicators to identify potential urban heat hotspots.

**4. Visualization**

The resulting raster datasets are used to visualize spatial heat patterns and support urban planning insights.

## 🔮 Future Enhancements

- AI/ML-based urban heat prediction.
- Real-time environmental data integration.
- Multi-city heat analysis.
- Advanced heat vulnerability classification.
- Automated urban greening recommendations.
- Historical heat trend analysis.
- Interactive mitigation planning and simulation.

## 🎯 Project Goal

The ultimate goal of UrbanHeat AI is to transform satellite-based environmental data into meaningful insights that help cities identify heat-vulnerable areas and make informed decisions toward sustainable urban development.

## 👩‍💻 Author

**Safiya Parveen**

Computer Science and Engineering Student

IIIT Bhubaneswar

---

⭐ If you find this project interesting, consider starring the repository!

**GitHub Repository:**  
https://github.com/Safiya-Parveen/Urban_Heat_Mitigation
