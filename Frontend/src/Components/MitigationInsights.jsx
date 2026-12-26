import React from "react";
import { AlertTriangle, Trees, Building2, ShieldCheck } from "lucide-react";

const MitigationInsights = ({ priorityData }) => {
  if (!priorityData) return null;

  const high = priorityData.high_priority.percentage;
  const moderate = priorityData.moderate_priority.percentage;
  const low = priorityData.low_priority.percentage;

  return (
    <div className="bg-slate-800/60 text-white p-6 rounded-xl mt-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-cyan-500/10 p-3 rounded-lg">
          <ShieldCheck className="text-cyan-400" size={26} />
        </div>

        <div>
          <h2 className="text-2xl font-bold">Urban Heat Mitigation Insights</h2>
          <p className="text-slate-400 text-sm">
            Insights generated from satellite-derived surface conditions
          </p>
        </div>
      </div>

      <div className="space-y-5">
        {/* High Priority Insight */}
        <div className="flex gap-4 bg-red-500/10 border border-red-500/20 p-4 rounded-xl">
          <AlertTriangle className="text-red-400 shrink-0" size={25} />

          <div>
            <h3 className="text-red-400 font-semibold">
              High Priority Areas — {high}%
            </h3>

            <p className="text-slate-300 text-sm mt-1">
              {high}% of valid pixels meet both high surface temperature and low
              vegetation conditions. Investigate these locations for targeted
              cooling interventions.
            </p>
          </div>
        </div>

        {/* Vegetation Insight */}
        <div className="flex gap-4 bg-green-500/10 border border-green-500/20 p-4 rounded-xl">
          <Trees className="text-green-400 shrink-0" size={25} />

          <div>
            <h3 className="text-green-400 font-semibold">
              Vegetation Strategy
            </h3>

            <p className="text-slate-300 text-sm mt-1">
              Consider increasing tree canopy and developing green spaces in
              locations where low vegetation coincides with high surface
              temperature.
            </p>
          </div>
        </div>

        {/* Built Environment Insight */}
        <div className="flex gap-4 bg-yellow-500/10 border border-yellow-500/20 p-4 rounded-xl">
          <Building2 className="text-yellow-400 shrink-0" size={25} />

          <div>
            <h3 className="text-yellow-400 font-semibold">
              Built Environment Strategy
            </h3>

            <p className="text-slate-300 text-sm mt-1">
              Investigate roof materials, shading and reflective surfaces in
              areas experiencing high surface temperatures.
            </p>
          </div>
        </div>

        {/* Overall Insight */}
        <div className="bg-cyan-500/10 border border-cyan-500/20 p-4 rounded-xl">
          <h3 className="text-cyan-400 font-semibold mb-2">
            Overall Distribution
          </h3>

          <p className="text-slate-300 text-sm">
            {low}% of valid pixels meet neither of the selected high-temperature
            and low-vegetation conditions, while
            {moderate}% meet one condition. Continue monitoring these areas to
            identify changing surface conditions.
          </p>
        </div>
      </div>
    </div>
  );
};

export default MitigationInsights;
