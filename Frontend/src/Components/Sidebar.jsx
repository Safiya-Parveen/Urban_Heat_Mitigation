
import React from 'react';
import {
  LayoutDashboard,
  Map,
  ChartNoAxesCombined,
  Trees,
  SlidersHorizontal,
  FileText,
  Layers,
  Settings,
  LogOut,
  Leaf
} from 'lucide-react';

const Sidebar = () => {

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Heat Map", icon: Map },
    { name: "Area Analysis", icon: ChartNoAxesCombined },
    { name: "Mitigation Planner", icon: Trees },
    { name: "Scenario Simulator", icon: SlidersHorizontal },
    { name: "Reports", icon: FileText },
    { name: "Data Layers", icon: Layers },
    { name: "Settings", icon: Settings }
  ];

  return (
    <aside className="w-64 shrink-0 min-h-[calc(100vh-80px)] 
      bg-[#080D18] border-r border-gray-800 
      flex flex-col justify-between p-4">

      {/* Logo section */}
      <div>

        <div className="flex items-center gap-3 mb-10 px-2">
          <Leaf size={32} className="text-green-400" />

          <div>
            <h1 className="font-bold text-lg">
              UrbanHeat AI
            </h1>
            <p className="text-xs text-gray-400">
              Cooler Cities, Better Future
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-2">

          {menuItems.map((item, index) => {

            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`w-full flex items-center gap-3 px-3 py-3
                rounded-lg transition-all duration-200
                ${index === 0
                  ? "bg-violet-600/20 text-violet-400"
                  : "text-gray-400 hover:bg-gray-800 hover:text-white"
                }`}
              >
                <Icon size={20} />

                <span className="text-sm font-medium">
                  {item.name}
                </span>

              </button>
            );
          })}

        </nav>

      </div>

      {/* Logout */}
      <button className="flex items-center gap-3 px-3 py-3
        text-gray-400 hover:text-red-400 transition-colors">
        <LogOut size={20} />
        <span>Logout</span>
      </button>

    </aside>
  );
};

export default Sidebar;
