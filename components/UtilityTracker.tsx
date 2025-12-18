import React, { useState, useMemo } from 'react';
import { Property, UtilityReading } from '../types';
import { 
  Zap, 
  Droplet, 
  Flame, 
  TrendingUp, 
  AlertTriangle, 
  Plus, 
  BarChart2, 
  ArrowRight 
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend 
} from 'recharts';

interface UtilityTrackerProps {
  properties: Property[];
  readings: UtilityReading[];
  onCreateTicket: () => void;
}

export const UtilityTracker: React.FC<UtilityTrackerProps> = ({ properties, readings, onCreateTicket }) => {
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>(properties[0]?.id || '');
  const [viewMode, setViewMode] = useState<'Cost' | 'Usage'>('Cost');

  const currentPropertyReadings = readings.filter(r => r.propertyId === selectedPropertyId);

  // Group data for chart (Month-based)
  const chartData = useMemo(() => {
    const data: Record<string, any> = {};
    
    currentPropertyReadings.forEach(r => {
      const month = new Date(r.date + '-01').toLocaleDateString('default', { month: 'short' });
      if (!data[month]) data[month] = { name: month, Electric: 0, Water: 0, Gas: 0 };
      
      data[month][r.type] = viewMode === 'Cost' ? r.cost : r.usage;
    });

    return Object.values(data).reverse(); // Mock sorting for demo
  }, [currentPropertyReadings, viewMode]);

  // Anomalies
  const anomalies = currentPropertyReadings.filter(r => r.status === 'High');

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fadeIn h-full flex flex-col">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Utility Management</h2>
          <p className="text-gray-500">Track energy consumption and detect anomalies.</p>
        </div>
        
        <div className="flex gap-3">
           <select 
             value={selectedPropertyId}
             onChange={(e) => setSelectedPropertyId(e.target.value)}
             className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
           >
             {properties.map(p => (
               <option key={p.id} value={p.id}>{p.name}</option>
             ))}
           </select>
           <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-bold shadow-lg shadow-indigo-200 transition flex items-center gap-2">
             <Plus className="w-4 h-4" /> Log Reading
           </button>
        </div>
      </div>

      {/* Anomaly Alerts */}
      {anomalies.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-4 animate-slideInRight">
           <div className="p-2 bg-red-100 text-red-600 rounded-lg mt-1">
             <AlertTriangle className="w-6 h-6" />
           </div>
           <div className="flex-1">
             <h3 className="font-bold text-red-900">Abnormal Usage Detected</h3>
             <p className="text-red-800 text-sm mb-2">
               Water usage for Oct 2023 is 40% higher than the 6-month average. This may indicate a hidden leak.
             </p>
             <div className="flex gap-3">
               <button 
                 onClick={onCreateTicket}
                 className="text-xs bg-red-600 text-white px-3 py-1.5 rounded font-bold hover:bg-red-700 transition"
               >
                 Create Maintenance Ticket
               </button>
               <button className="text-xs text-red-700 font-bold hover:underline">Dismiss</button>
             </div>
           </div>
        </div>
      )}

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="p-3 bg-yellow-100 text-yellow-600 rounded-lg">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase">Electric (Oct)</p>
              <h3 className="text-2xl font-bold text-gray-800">$840</h3>
              <span className="text-xs text-green-600 font-bold flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> -12% vs Sep
              </span>
            </div>
         </div>

         <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
              <Droplet className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase">Water (Oct)</p>
              <h3 className="text-2xl font-bold text-gray-800">$450</h3>
              <span className="text-xs text-red-600 font-bold flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> +40% vs Avg
              </span>
            </div>
         </div>

         <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="p-3 bg-orange-100 text-orange-600 rounded-lg">
              <Flame className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase">Gas (Oct)</p>
              <h3 className="text-2xl font-bold text-gray-800">$180</h3>
              <span className="text-xs text-gray-400 font-bold flex items-center gap-1">
                Stable
              </span>
            </div>
         </div>
      </div>

      {/* Main Chart */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex-1 flex flex-col min-h-[400px]">
         <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-gray-800 text-lg flex items-center gap-2">
              <BarChart2 className="w-5 h-5 text-indigo-500" /> Utility Trends
            </h3>
            <div className="bg-gray-100 p-1 rounded-lg flex text-sm font-bold">
               <button 
                 onClick={() => setViewMode('Cost')}
                 className={`px-3 py-1 rounded transition ${viewMode === 'Cost' ? 'bg-white text-indigo-600 shadow' : 'text-gray-500'}`}
               >
                 Cost ($)
               </button>
               <button 
                 onClick={() => setViewMode('Usage')}
                 className={`px-3 py-1 rounded transition ${viewMode === 'Usage' ? 'bg-white text-indigo-600 shadow' : 'text-gray-500'}`}
               >
                 Usage
               </button>
            </div>
         </div>

         <div className="flex-1 w-full min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
               <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} prefix={viewMode === 'Cost' ? '$' : ''} />
                  <Tooltip 
                    cursor={{fill: '#f9fafb'}}
                    contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                  />
                  <Legend />
                  <Bar dataKey="Electric" stackId="a" fill="#eab308" radius={[0, 0, 4, 4]} />
                  <Bar dataKey="Gas" stackId="a" fill="#f97316" />
                  <Bar dataKey="Water" stackId="a" fill="#3b82f6" radius={[4, 4, 0, 0]} />
               </BarChart>
            </ResponsiveContainer>
         </div>
      </div>

    </div>
  );
};