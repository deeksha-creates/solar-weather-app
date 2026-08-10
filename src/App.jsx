import React, { useState, useEffect, useMemo } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, Legend, Area, AreaChart 
} from 'recharts';
import { Sun, Leaf, BarChart3, Info, Home, Wind, TreePine, TriangleAlert, Filter } from 'lucide-react';
import axios from 'axios';

const APPS_SCRIPT_URL = import.meta.env.VITE_APPS_SCRIPT_URL;;
const OPENWEATHER_KEY = import.meta.env.VITE_OPENWEATHER_KEY;

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [sheetData, setSheetData] = useState([]);
  const [owData, setOwData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter State: 'all', '10' (last 10 readings), '20'
  const [filterRange, setFilterRange] = useState('all');

  useEffect(() => {
    const getData = async () => {
      console.log("URL:", APPS_SCRIPT_URL); 

      if (!APPS_SCRIPT_URL) {
        setError("VITE_APPS_SCRIPT_URL is missing in .env");
        setLoading(false);
        return;
      }
      
      try {
        const res = await axios.get(APPS_SCRIPT_URL);
        setSheetData(res.data.data);
        
        // Defensive check: Ensure the response has the data we expect
        if (res.data && res.data.data) {
          setSheetData(res.data.data);
        } else {
          throw new Error("Invalid data format from Google Sheets");
        }
        
        const owRes = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=Coimbatore&units=metric&appid=${OPENWEATHER_KEY}`);
        setOwData(owRes.data);
        setLoading(false);
      } catch (err) {
        console.error("Fetch failed", err);
        setError(err.message);
        setLoading(false);
      }
    };
    getData();
  }, []);

  // Filter Logic
  const displayData = useMemo(() => {
    if (filterRange === 'all') return sheetData;
    return sheetData.slice(-parseInt(filterRange));
  }, [sheetData, filterRange]);

  const latest = sheetData[sheetData.length - 1] || { temperature: 0, humidity: 0 };

  const renderFilterPills = () => {
    return ['10', '25', 'all'].map((r) => {
      const isActive = filterRange === r;

      let buttonClass = "px-3 py-1 rounded-lg text-[10px] font-bold uppercase transition-all ";

      if (isActive) {
        buttonClass += "bg-eco text-white shadow-md border-eco";
      } else {
        buttonClass += "text-eco/50 hover:text-eco border-transparent";
      }
      
      return (
        <button key={r} onClick={() => setFilterRange(r)} className={buttonClass}>
          {r === 'all' ? 'Max' : `${r} pts`}
        </button>
      );
    });
  };

  return (
    <div className="min-h-screen max-w-2xl mx-auto px-4 pt-8 pb-32">
      
      {/* HEADER */}
      <header className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-black text-eco tracking-tighter italic">SOLAR<span className="text-emerald-600">LOG</span></h1>
          <div className="flex items-center text-[10px] font-bold text-eco/60 uppercase tracking-widest">
            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse mr-2"></div>
            Live Station: Coimbatore
          </div>
        </div>
        <div className="h-12 w-12 bg-solar rounded-2xl flex items-center justify-center shadow-lg rotate-3">
          <Sun className="text-eco" size={28} />
        </div>
      </header>

      {loading ? (
        <div className="glass-card p-20 text-center animate-pulse text-eco font-bold">Syncing with Greenhouse...</div>
      ) : error ? (
        /* Show error if something went wrong */
        <div className="glass-card p-10 text-center border-red-500 border-2">
           <p className="text-red-600 font-bold">Launch Interrupted</p>
           <p className="text-xs text-red-500/70 mt-2">{error}</p>
           <button onClick={() => window.location.reload()} className="mt-4 bg-red-500 text-white px-4 py-2 rounded-lg">Retry</button>
        </div>
      ) : (
        <main className="space-y-6">
          
          {activeTab === 'home' && (
            <>
              {/* BIG KPI CARDS */}
              <div className="grid grid-cols-2 gap-4">
                <div className="glass-card p-6 border-l-8 border-eco">
                  <p className="text-[10px] font-black text-eco/40 uppercase mb-1">Internal Temp</p>
                  <p className="text-4xl font-black text-eco">{latest.temperature}°</p>
                </div>
                <div className="glass-card p-6 border-l-8 border-amber-400">
                  <p className="text-[10px] font-black text-amber-600/40 uppercase mb-1">Humidity</p>
                  <p className="text-4xl font-black text-amber-600">{latest.humidity}%</p>
                </div>
              </div>

              {/* ENHANCED BIG CHART SECTION */}
              <div className="glass-card p-6 shadow-xl">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-sm font-black text-eco/60 uppercase flex items-center">
                    <Filter size={14} className="mr-2" /> Data Analytics
                  </h3>
                  
                  {/* FILTER PILLS */}
                  <div className="flex bg-eco-light/50 p-1 rounded-xl">
                    {renderFilterPills()}
                  </div>
                </div>

                <div className="h-[400px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={displayData} margin={{ top: 5, right: 5, left: -20, bottom: 10 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(45,106,79,0.1)" vertical={false} />
                      <XAxis 
                        dataKey="displayTime" 
                        tick={{fontSize: 10, fontWeight: 'bold', fill: '#2d6a4f', dy: 14}} 
                        axisLine={false}
                        tickLine={false}
                      />
                      {/* Left Axis: Temp */}
                      <YAxis 
                        yAxisId="left"
                        domain={['dataMin - 2', 'dataMax + 2']}
                        tick={{fontSize: 10, fontWeight: 'bold', fill: '#2d6a4f'}}
                        axisLine={false}
                        tickLine={false}
                      />
                      {/* Right Axis: Humidity */}
                      <YAxis 
                        yAxisId="right" 
                        orientation="right"
                        domain={[0, 100]}
                        tick={{fontSize: 10, fontWeight: 'bold', fill: '#d97706'}}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: 'rgba(255, 255, 255, 0.9)', 
                          borderRadius: '1.5rem', 
                          border: 'none', 
                          boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
                          fontSize: '12px',
                          fontWeight: 'bold'
                        }} 
                      />
                      <Legend verticalAlign="top" height={36} iconType="circle" />
                      <Line 
                        yAxisId="left"
                        type="monotone" 
                        dataKey="temperature" 
                        name="Temp (°C)"
                        stroke="#2d6a4f" 
                        strokeWidth={4} 
                        dot={{ r: (filterRange === '10' || filterRange === '25') ? 4 : 0, fill: '#2d6a4f', strokeWidth: (filterRange === '10' || filterRange === '25') ? 2 : 0, 
                          stroke: (filterRange === '10' || filterRange === '25') ? '#fff' : 'none'}}
                        activeDot={{ r: 8 }}
                      />
                      <Line 
                        yAxisId="right"
                        type="monotone" 
                        dataKey="humidity" 
                        name="Humidity (%)"
                        stroke="#d97706" 
                        strokeWidth={4} 
                        dot={{ r: (filterRange === '10' || filterRange === '25') ? 4 : 0, fill: '#d97706', strokeWidth: (filterRange === '10' || filterRange === '25') ? 2 : 0, 
                          stroke: (filterRange === '10' || filterRange === '25') ? '#fff' : 'none'}}
                        activeDot={{ r: 8 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </>
          )}

          {/* TAB: COMPARE */}
          {activeTab === 'compare' && (
            <div className="glass-card p-8 space-y-8">
              <h2 className="text-2xl font-bold text-eco flex items-center"><Wind className="mr-2"/> Local vs City</h2>
              <div className="space-y-6">
                <div className="relative p-10 bg-white/40 rounded-3xl overflow-hidden border border-white">
                   <div className="absolute top-0 right-0 p-2 bg-eco text-white/80 text-[10px] font-bold rounded-bl-xl">HOME SENSOR</div>
                   <p className="text-sm font-bold text-eco/60 mb-2">ESP32 (Internal)</p>
                   <p className="text-4xl font-black text-eco">{latest.temperature}°C</p>
                </div>

                <div className="relative p-10 bg-amber-100/40 rounded-3xl overflow-hidden border border-amber-200">
                   <div className="absolute top-0 right-0 p-2 bg-amber-600 text-white/80 text-[10px] font-bold rounded-bl-xl">OPENWEATHER API</div>
                   <p className="text-sm font-bold text-amber-700/60 mb-2">Coimbatore (Main))</p>
                   <p className="text-4xl font-black text-amber-600">{owData?.main?.temp}°C</p>
                </div>
              </div>
              <div className="p-4 bg-eco rounded-3xl text-solar text-xs leading-relaxed italic border border-eco-200">
                Your home is currently {Math.abs(latest.temperature - owData?.main?.temp).toFixed(1)}°C 
                {latest.temperature > owData?.main?.temp ? ' warmer' : ' cooler'} than the city average.
              </div>
            </div>
          )}

          {/* TAB: INFO */}
          {activeTab === 'info' && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-eco flex items-center"><Leaf className="mr-2"/> Eco-Action</h2>
              <div className="glass-card p-8 bg-eco text-white shadow-emerald-200 shadow-xl">
                <TriangleAlert size={40} className="mb-4 text-solar bg-eco/80 rounded-xl p-1" />
                <h2 className="text-2xl font-bold text-eco mb-1">Combat Warming</h2>
                <p className="text-eco/70">Small climate monitoring stations like this help us understand the "Urban Heat Island" effect in Coimbatore. Knowledge is the first step to reforestation.</p>
              </div>
              <div className="glass-card p-6 space-y-4">
                <div className="flex items-start">
                   <div className="bg-solar p-3 rounded-xl mr-4"><Wind size={20} className="text-eco"/></div>
                   <div>
                     <h4 className="font-bold text-eco mb-1">Cross-Ventilation</h4>
                     <p className="text-eco/70">Design homes for airflow to reduce AC load by 40%.</p>
                   </div>
                </div>
              </div>
              <div className="glass-card p-6 space-y-4">
                <div className="flex items-start">
                   <div className="bg-solar p-3 rounded-xl mr-4"><Sun size={20} className="text-eco"/></div>
                   <div>
                     <h4 className="font-bold text-eco mb-1">Rooftop Solar</h4>
                     <p className="text-eco/70">Coimbatore averages 300 sunny days. Transitioning to 3kW solar can offset 4 tons of CO2 annually.</p>
                   </div>
                </div>
              </div>
              <div className="glass-card p-6 space-y-4">
                <div className="flex items-start">
                   <div className="bg-solar p-3 rounded-xl mr-4"><TreePine size={20} className="text-eco"/></div>
                   <div>
                     <h4 className="font-bold text-eco mb-1">Miyawaki Forests</h4>
                     <p className="text-eco/70">Planting dense native saplings in small home plots can reduce localized temperature by 2-3°C.</p>
                   </div>
                </div>
              </div>
            </div>
          )}
        </main>
      )}

      {/* MOBILE NAV BAR */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] glass-card p-2 flex justify-between items-center shadow-2xl border-white/60 border-2">
        <button onClick={() => setActiveTab('home')} className={`flex-1 py-4 flex justify-center transition-all ${activeTab === 'home' ? 'bg-eco text-white rounded-2xl shadow-lg' : 'text-eco/30'}`}><Home /></button>
        <button onClick={() => setActiveTab('compare')} className={`flex-1 py-4 flex justify-center transition-all ${activeTab === 'compare' ? 'bg-eco text-white rounded-2xl shadow-lg' : 'text-eco/30'}`}><BarChart3 /></button>
        <button onClick={() => setActiveTab('info')} className={`flex-1 py-4 flex justify-center transition-all ${activeTab === 'info' ? 'bg-eco text-white rounded-2xl shadow-lg' : 'text-eco/30'}`}><Info /></button>
      </nav>
    </div>
  );
}