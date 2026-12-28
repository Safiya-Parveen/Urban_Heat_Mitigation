import React, { useState } from "react";
import "leaflet/dist/leaflet.css";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  ImageOverlay,
  useMapEvents,
} from "react-leaflet";

// ----------------------------------
// MAP CLICK HANDLER
// ----------------------------------

const MapClickHandler = ({ onMapClick }) => {
  useMapEvents({
    click: (event) => {
      const { lat, lng } = event.latlng;
      onMapClick(lat, lng);
    },
  });

  return null;
};

// ----------------------------------
// MAIN HEAT MAP COMPONENT
// ----------------------------------

const HeatMap = () => {
  const [city, setCity] = useState("Bhubaneswar");
  const [pixelInfo, setPixelInfo] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [mapLayer, setMapLayer] = useState("priority");

  // ----------------------------------
  // CITY LOCATIONS
  // ----------------------------------

  const locations = {
    Bhubaneswar: [20.2961, 85.8245],
    Cuttack: [20.4625, 85.883],
    Rourkela: [22.2604, 84.8536],
  };

  // ----------------------------------
  // BACKEND IMAGE ENDPOINTS
  // ----------------------------------

  const hotspotImage = "http://127.0.0.1:8000/api/hotspot-map";

  const priorityImage = "http://127.0.0.1:8000/api/priority-map";

  // ----------------------------------
  // RASTER BOUNDS
  // ----------------------------------

  const hotspotBounds = [
    [20.16115941607966, 85.68176095696202],
    [20.431192990485986, 85.9679642064825],
  ];

  // ----------------------------------
  // FETCH PIXEL INFORMATION
  // ----------------------------------

  const fetchPixelInfo = async (lat, lng) => {
    setSelectedLocation([lat, lng]);

    try {
      setLoading(true);
      setError("");
      setPixelInfo(null);

      const response = await fetch(
        `http://127.0.0.1:8000/api/pixel-info?lat=${lat}&lon=${lng}`,
      );

      if (!response.ok) {
        const errorData = await response.json();

        throw new Error(errorData.detail || "Failed to fetch pixel data");
      }

      const data = await response.json();

      setPixelInfo(data);
    } catch (error) {
      setPixelInfo(null);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // ----------------------------------
  // SELECTED CITY POSITION
  // ----------------------------------

  const position = locations[city];

  // ----------------------------------
  // PRIORITY COLORS
  // ----------------------------------

  const priorityColor =
    pixelInfo?.priority_level === "High"
      ? "text-red-400"
      : pixelInfo?.priority_level === "Moderate"
        ? "text-yellow-400"
        : "text-green-400";

  const progressColor =
    pixelInfo?.priority_level === "High"
      ? "bg-red-500"
      : pixelInfo?.priority_level === "Moderate"
        ? "bg-yellow-400"
        : "bg-green-500";

  // ----------------------------------
  // MAIN UI
  // ----------------------------------

  return (
    <section className="px-6 md:px-10 py-12 text-white">
      {/* ----------------------------------
          HEADING
      ---------------------------------- */}

      <div className="flex flex-col md:flex-row justify-between items-center gap-5 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold">Urban Heat Map</h1>

          <p className="text-gray-400 mt-2">
            Monitor land surface temperature patterns and identify potential
            urban heat hotspots.
          </p>

          <p className="text-cyan-400 mt-2">Currently viewing: {city}</p>
        </div>

        {/* CITY SELECTOR */}

        <div>
          <label className="text-gray-400 text-sm block mb-2">
            Select City
          </label>

          <select
            value={city}
            onChange={(e) => {
              setCity(e.target.value);
              setPixelInfo(null);
              setSelectedLocation(null);
              setError("");
            }}
            className="bg-[#111C30] border border-gray-700 rounded-lg px-5 py-3 text-white outline-none focus:border-cyan-400"
          >
            <option value="Bhubaneswar">Bhubaneswar</option>

            <option value="Cuttack">Cuttack</option>

            <option value="Rourkela">Rourkela</option>
          </select>
        </div>
      </div>

      {/* ----------------------------------
          MAP LAYER SELECTOR
      ---------------------------------- */}

      {city === "Bhubaneswar" && (
        <div className="mb-5 flex flex-wrap gap-3">
          <button
            onClick={() => setMapLayer("priority")}
            className={`px-5 py-2 rounded-lg border transition ${
              mapLayer === "priority"
                ? "bg-cyan-500/20 border-cyan-400 text-cyan-300"
                : "bg-[#111C30] border-gray-700 text-gray-300"
            }`}
          >
            Mitigation Priority
          </button>

          <button
            onClick={() => setMapLayer("hotspot")}
            className={`px-5 py-2 rounded-lg border transition ${
              mapLayer === "hotspot"
                ? "bg-cyan-500/20 border-cyan-400 text-cyan-300"
                : "bg-[#111C30] border-gray-700 text-gray-300"
            }`}
          >
            Hotspot Map
          </button>
        </div>
      )}

      {/* ----------------------------------
          INTERACTIVE MAP
      ---------------------------------- */}

      <div className="border border-gray-700 rounded-2xl overflow-hidden">
        <MapContainer
          key={city}
          center={position}
          zoom={12}
          style={{
            height: "450px",
            width: "100%",
          }}
        >
          <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* B H U B A N E S W A R  L A Y E R S */}

          {city === "Bhubaneswar" && (
            <>
              {/* PRIORITY OVERLAY */}

              {mapLayer === "priority" && (
                <ImageOverlay
                  key="priority-overlay"
                  url={priorityImage}
                  bounds={hotspotBounds}
                  opacity={0.8}
                />
              )}

              {/* HOTSPOT OVERLAY */}

              {mapLayer === "hotspot" && (
                <ImageOverlay
                  key="hotspot-overlay"
                  url={hotspotImage}
                  bounds={hotspotBounds}
                  opacity={0.75}
                />
              )}

              {/* MAP CLICK HANDLER */}

              <MapClickHandler onMapClick={fetchPixelInfo} />
            </>
          )}

          {/* CITY MARKER */}

          <Marker position={position}>
            <Popup>{city}</Popup>
          </Marker>

          {/* SELECTED LOCATION MARKER */}

          {selectedLocation && city === "Bhubaneswar" && (
            <Marker position={selectedLocation}>
              <Popup>
                <strong>Selected Analysis Location</strong>
                <br />
                Latitude: {selectedLocation[0].toFixed(5)}
                <br />
                Longitude: {selectedLocation[1].toFixed(5)}
              </Popup>
            </Marker>
          )}
        </MapContainer>
      </div>

      <p className="text-sm text-cyan-400 mt-4">
        Click inside the Bhubaneswar study area to inspect satellite data.
      </p>

      {/* ----------------------------------
          LOADING STATE
      ---------------------------------- */}

      {loading && (
        <div className="mt-6 bg-[#111C30] border border-gray-700 rounded-xl p-5">
          <p className="text-cyan-400 animate-pulse">
            Fetching satellite pixel information...
          </p>
        </div>
      )}

      {/* ----------------------------------
          ERROR STATE
      ---------------------------------- */}

      {error && (
        <div className="mt-6 bg-red-950/40 border border-red-500/40 rounded-xl p-5">
          <h3 className="text-red-400 font-bold">Unable to fetch data</h3>

          <p className="text-gray-300 mt-2">{error}</p>
        </div>
      )}

      {/* ----------------------------------
          LOCATION ANALYSIS
      ---------------------------------- */}

      {pixelInfo && (
        <div className="mt-7 bg-[#111C30] border border-gray-700 rounded-2xl p-6">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-2xl font-bold">Location Analysis</h2>

            <button
              onClick={() => {
                setPixelInfo(null);
                setSelectedLocation(null);
              }}
              className="text-gray-400 hover:text-white"
            >
              Clear
            </button>
          </div>

          <p className="text-gray-400 text-sm mb-6">
            Latitude: {pixelInfo.latitude.toFixed(6)}
            {" | "}
            Longitude: {pixelInfo.longitude.toFixed(6)}
          </p>

          {/* SATELLITE METRICS */}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* LST */}

            <div className="bg-[#1B2940] rounded-xl p-5">
              <p className="text-gray-400 text-sm">Land Surface Temperature</p>

              <h3 className="text-3xl font-bold text-orange-400 mt-2">
                {pixelInfo.LST_Celsius.toFixed(2)}°C
              </h3>
            </div>

            {/* NDVI */}

            <div className="bg-[#1B2940] rounded-xl p-5">
              <p className="text-gray-400 text-sm">Vegetation Index (NDVI)</p>

              <h3 className="text-3xl font-bold text-green-400 mt-2">
                {pixelInfo.NDVI.toFixed(3)}
              </h3>
            </div>

            {/* HOTSPOT */}

            <div className="bg-[#1B2940] rounded-xl p-5">
              <p className="text-gray-400 text-sm">Hotspot Classification</p>

              <h3
                className={`text-2xl font-bold mt-2 ${
                  pixelInfo.is_hotspot ? "text-red-400" : "text-green-400"
                }`}
              >
                {pixelInfo.is_hotspot ? "Potential Hotspot" : "Not Classified"}
              </h3>
            </div>
          </div>

          {/* ----------------------------------
              MITIGATION PRIORITY SCORE
          ---------------------------------- */}

          {pixelInfo.priority_score !== undefined && (
            <div className="mt-6 bg-[#1B2940] border border-gray-700 rounded-xl p-5">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h3 className="text-lg font-bold">
                    Mitigation Priority Score
                  </h3>

                  <p className="text-sm text-gray-400 mt-1">
                    Based on LST and NDVI threshold conditions
                  </p>
                </div>

                <div className="text-right">
                  <h2 className={`text-3xl font-extrabold ${priorityColor}`}>
                    {pixelInfo.priority_score}/100
                  </h2>

                  <p className={`text-sm font-semibold ${priorityColor}`}>
                    {pixelInfo.priority_level} Priority
                  </p>
                </div>
              </div>

              {/* PROGRESS BAR */}

              <div className="w-full h-3 bg-gray-700 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${progressColor}`}
                  style={{
                    width: `${pixelInfo.priority_score}%`,
                  }}
                />
              </div>

              {/* SCORE CONTRIBUTIONS */}

              <div className="grid grid-cols-2 gap-4 mt-5">
                <div className="bg-[#111C30] rounded-lg p-3">
                  <p className="text-gray-400 text-sm">High LST condition</p>

                  <p className="font-bold mt-1">
                    {pixelInfo.LST_Celsius > 37.31 ? "+50 points" : "0 points"}
                  </p>
                </div>

                <div className="bg-[#111C30] rounded-lg p-3">
                  <p className="text-gray-400 text-sm">Low NDVI condition</p>

                  <p className="font-bold mt-1">
                    {pixelInfo.NDVI < 0.4102 ? "+50 points" : "0 points"}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ----------------------------------
              MITIGATION RECOMMENDATION
          ---------------------------------- */}

          <div className="mt-6 bg-[#172D36] border border-cyan-500/30 rounded-xl p-5">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-cyan-500/20 p-3 rounded-lg">
                <span className="text-2xl">🌳</span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-cyan-400">
                  UrbanHeat AI Recommendation
                </h3>

                <p className="text-sm text-gray-400">Risk: {pixelInfo.risk}</p>
              </div>
            </div>

            <p className="text-gray-200 leading-relaxed">
              {pixelInfo.recommendation}
            </p>
          </div>

          {/* ----------------------------------
              RASTER COORDINATES
          ---------------------------------- */}

          <div className="mt-6 border-t border-gray-700 pt-4">
            <h3 className="font-semibold mb-2">Raster Pixel Information</h3>

            <p className="text-sm text-gray-400">
              Row: {pixelInfo.row}
              {" | "}
              Column: {pixelInfo.column}
            </p>
          </div>
        </div>
      )}

      {/* ----------------------------------
          MAP LEGEND
      ---------------------------------- */}

      <div className="mt-7 bg-[#111C30] border border-gray-700 rounded-xl p-5">
        <h3 className="font-semibold mb-4">
          {mapLayer === "priority"
            ? "Mitigation Priority Legend"
            : "Hotspot Classification"}
        </h3>

        {mapLayer === "priority" && city === "Bhubaneswar" ? (
          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded bg-red-500" />

              <span className="text-sm text-gray-300">High Priority</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded bg-amber-500" />

              <span className="text-sm text-gray-300">Moderate Priority</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded bg-green-500" />

              <span className="text-sm text-gray-300">Low Priority</span>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 rounded bg-red-500 opacity-80" />

              <span className="text-sm text-gray-300">
                Potential heat hotspot
              </span>
            </div>

            <p className="text-sm text-gray-400 mt-3">
              Transparent areas represent pixels not classified as hotspots.
            </p>
          </>
        )}
      </div>

      {/* ----------------------------------
          DATA SOURCE
      ---------------------------------- */}

      <p className="text-xs text-gray-500 mt-4">
        Source: Landsat 9 satellite-derived land surface temperature and NDVI
        analysis, March–May 2025. Priority score is an exploratory
        surface-condition indicator, not a validated human heat-risk assessment.
      </p>
    </section>
  );
};

export default HeatMap;
