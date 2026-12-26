import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Features from "./Components/Features";
import Dashboard from "./Components/Dashboard";
import Sidebar from "./Components/Sidebar";
import HeatMap from "./Components/HeatMap";
import CityPriority from "./Components/CityPriority";

function App() {
  return (
    <div className="min-h-screen bg-[#0B1120] text-white">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className="flex-1 min-w-0 p-6">
          <Hero />
          <CityPriority />
          <Features />
          <Dashboard />
          <HeatMap />
        </main>
      </div>
    </div>
  );
}

export default App;
