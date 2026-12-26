import React, { useEffect, useState } from "react";
import image from "../assets/City.png";

const Dashboard = () => {
  // State management
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [hotspotData, setHotspotData] = useState(null);

  // Fetch data from FastAPI
  useEffect(() => {
    // API 1: Satellite statistics
    fetch("http://127.0.0.1:8000/api/stats")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch satellite data");
        }
        return response.json();
      })
      .then((data) => {
        setStats(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });

    // API 2: Hotspot analysis
    fetch("http://127.0.0.1:8000/api/hotspot-analysis")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch hotspot analysis");
        }
        return response.json();
      })
      .then((data) => {
        setHotspotData(data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  // Dashboard features
  const features = [
    {
      icon: "🗺️",
      title: "Interactive Heat Map",
      description:
        "Visualize urban heat hotspots across different areas of a city.",
      border: "border-cyan-400",
    },
    {
      icon: "📊",
      title: "Real-Time Analytics",
      description:
        "Monitor temperature, humidity, AQI, vegetation cover and heat index through environmental analytics.",
      border: "border-blue-400",
    },
    {
      icon: "🤖",
      title: "AI Recommendations",
      description:
        "Receive intelligent mitigation strategies including tree plantation, cool roofs and water body development.",
      border: "border-purple-400",
    },
    {
      icon: "📈",
      title: "Predictive Insights",
      description:
        "Predict future heat-risk zones using machine learning models and support smarter urban planning.",
      border: "border-green-400",
    },
  ];

  return (
    <section className="px-6 md:px-10 py-16">
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-extrabold">
          AI Monitoring Interface
        </h1>

        <p className="text-gray-400 mt-4 max-w-3xl mx-auto leading-7">
          Visualize urban heat patterns, monitor environmental data, and receive
          AI-powered mitigation recommendations through a unified dashboard.
        </p>
      </div>

      {/* Main Layout */}
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-8">
        {/* Image */}
        <div className="w-full lg:w-[45%]">
          <img
            src={image}
            alt="Urban city model"
            className="w-full h-[350px] md:h-[420px]
            object-cover rounded-3xl
            shadow-2xl shadow-cyan-500/10
            hover:scale-[1.02]
            transition-all duration-500"
          />
        </div>

        {/* Feature Cards */}
        <div className="w-full lg:w-[55%] grid grid-cols-1 sm:grid-cols-2 gap-5">
          {features.map((feature) => (
            <div
              key={feature.title}
              className={`bg-[#111C30] border border-gray-800
              ${feature.border} border-l-4 rounded-2xl
              p-5 min-h-[200px]
              hover:bg-[#192940] hover:-translate-y-1
              hover:shadow-lg hover:shadow-cyan-500/10
              transition-all duration-300`}
            >
              <div className="text-3xl mb-3">{feature.icon}</div>

              <h3 className="text-lg md:text-xl font-bold text-white">
                {feature.title}
              </h3>

              <p className="text-gray-400 text-sm leading-6 mt-3">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Satellite Statistics */}
      <div className="max-w-7xl mx-auto mt-16">
        <h2 className="text-3xl font-bold text-center mb-8">
          Bhubaneswar Satellite Analytics
        </h2>

        {loading && (
          <p className="text-center text-cyan-400">Loading satellite data...</p>
        )}

        {error && <p className="text-center text-red-400">{error}</p>}

        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Average NDVI",
                value: stats.NDVI.mean.toFixed(3),
                unit: "",
              },
              {
                title: "Average Land Surface Temperature",
                value: stats.LST.mean.toFixed(2),
                unit: "°C",
              },
              {
                title: "Maximum Land Surface Temperature",
                value: stats.LST.max.toFixed(2),
                unit: "°C",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-[#111C30] border border-cyan-500/30
                rounded-2xl p-6 text-center
                hover:-translate-y-1 transition-all duration-300"
              >
                <h3 className="text-gray-400 text-sm mb-3">{item.title}</h3>

                <p className="text-3xl font-bold text-cyan-400">
                  {item.value} {item.unit}
                </p>
              </div>
            ))}
          </div>
        )}

        <p className="text-center text-gray-500 text-xs mt-6">
          Source: Landsat 9 satellite analysis | March–May 2025
          <br />
          Land Surface Temperature (LST), not air temperature.
        </p>

        {/* Advanced Hotspot Analytics */}
        {hotspotData && (
          <div className="mt-12">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
              Urban Heat Hotspot Analysis
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "Potential Hotspot Area",
                  value: hotspotData.hotspot_area_km2.toFixed(2),
                  unit: "km²",
                  icon: "🔥",
                },
                {
                  title: "Valid Observation Area",
                  value: hotspotData.valid_observation_area_km2.toFixed(2),
                  unit: "km²",
                  icon: "🗺️",
                },
                {
                  title: "Hotspot Coverage",
                  value: hotspotData.hotspot_coverage_percent.toFixed(2),
                  unit: "%",
                  icon: "📊",
                },
                {
                  title: "Mean Hotspot LST",
                  value: hotspotData.mean_hotspot_lst_celsius.toFixed(2),
                  unit: "°C",
                  icon: "🌡️",
                },
                {
                  title: "Mean Hotspot NDVI",
                  value: hotspotData.mean_hotspot_ndvi.toFixed(3),
                  unit: "",
                  icon: "🌿",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-[#111C30] border border-gray-700
                  rounded-2xl p-6 text-center
                  hover:border-cyan-400 hover:-translate-y-1
                  transition-all duration-300"
                >
                  <div className="text-3xl mb-3">{item.icon}</div>

                  <h3 className="text-gray-400 text-sm mb-3">{item.title}</h3>

                  <p className="text-3xl font-bold text-cyan-400">
                    {item.value} {item.unit}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Dashboard;
