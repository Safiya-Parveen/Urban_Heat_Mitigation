import React, { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

import MitigationInsights from "./MitigationInsights";

const CityPriority = () => {
  const [priorityData, setPriorityData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch city priority data from FastAPI
  useEffect(() => {
    const fetchPriorityData = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/api/city-priority");

        if (!response.ok) {
          throw new Error("Failed to fetch priority data");
        }

        const data = await response.json();

        setPriorityData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPriorityData();
  }, []);

  if (loading) {
    return <p className="text-white">Loading priority data...</p>;
  }

  if (error) {
    return <p className="text-red-400">{error}</p>;
  }

  const chartData = [
    {
      name: "High Priority",
      value: priorityData.high_priority.pixels,
      color: "#ef4444",
    },
    {
      name: "Moderate Priority",
      value: priorityData.moderate_priority.pixels,
      color: "#f59e0b",
    },
    {
      name: "Low Priority",
      value: priorityData.low_priority.pixels,
      color: "#22c55e",
    },
  ];

  return (
    <div className="bg-slate-900 text-white p-6 rounded-xl">
      <h2 className="text-2xl font-bold mb-6">
        City-Level Mitigation Priority
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-red-500/10 border border-red-500/30 p-5 rounded-xl">
          <p className="text-red-400">High Priority</p>
          <h3 className="text-3xl font-bold">
            {priorityData.high_priority.percentage}%
          </h3>
          <p className="text-slate-400 text-sm">
            {priorityData.high_priority.pixels.toLocaleString()} pixels
          </p>
        </div>

        <div className="bg-yellow-500/10 border border-yellow-500/30 p-5 rounded-xl">
          <p className="text-yellow-400">Moderate Priority</p>
          <h3 className="text-3xl font-bold">
            {priorityData.moderate_priority.percentage}%
          </h3>
          <p className="text-slate-400 text-sm">
            {priorityData.moderate_priority.pixels.toLocaleString()} pixels
          </p>
        </div>

        <div className="bg-green-500/10 border border-green-500/30 p-5 rounded-xl">
          <p className="text-green-400">Low Priority</p>
          <h3 className="text-3xl font-bold">
            {priorityData.low_priority.percentage}%
          </h3>
          <p className="text-slate-400 text-sm">
            {priorityData.low_priority.pixels.toLocaleString()} pixels
          </p>
        </div>
      </div>

      <div className="mt-10 bg-slate-800/60 p-6 rounded-xl">
        <h3 className="text-xl font-bold mb-4">Priority Distribution</h3>

        <div className="w-full h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={75}
                outerRadius={115}
                paddingAngle={4}
                label={({ percent }) => `${(percent * 100).toFixed(1)}%`}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>

              <Tooltip
                formatter={(value) => value.toLocaleString() + " pixels"}
                contentStyle={{
                  backgroundColor: "#0f172a",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />

              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <MitigationInsights priorityData={priorityData} />

      <p className="text-slate-400 mt-6 text-sm">
        Total valid pixels analysed:{" "}
        {priorityData.total_valid_pixels.toLocaleString()}
      </p>
    </div>
  );
};

export default CityPriority;
