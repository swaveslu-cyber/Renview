import React, { useState } from 'react';
import { Property, IoTDevice } from '../types';
import { 
  Wifi, 
  WifiOff, 
  Battery, 
  Lock, 
  Unlock, 
  Thermometer, 
  Camera, 
  Activity, 
  Power,
  RefreshCw,
  Search,
  Filter,
  Leaf
} from 'lucide-react';

interface SmartBuildingProps {
  properties: Property[];
  devices: IoTDevice[];
}

export const SmartBuilding: React.FC<SmartBuildingProps> = ({ properties, devices: initialDevices }) => {
  const [devices, setDevices] = useState<IoTDevice[]>(initialDevices);
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>('all');
  const [filterType, setFilterType] = useState<string>('all');

  const filteredDevices = devices.filter(d => {
    const matchProp = selectedPropertyId === 'all' || d.propertyId === selectedPropertyId;
    const matchType = filterType === 'all' || d.type === filterType;
    return matchProp && matchType;
  });

  const toggleLock = (id: string) => {
    setDevices(devices.map(d => 
      d.id === id ? { ...d, state: { ...d.state, locked: !d.state.locked } } : d
    ));
  };

  const setEcoMode = () => {
    // Set all thermostats in vacant units (mocked as unit 305/empty ones) to Eco
    setDevices(devices.map(d => 
      d.type === 'Thermostat' && (d.unitId === '305' || d.unitId === '102') 
        ? { ...d, state: { ...d.state, mode: 'Eco', targetTemperature: 78 } } 
        : d
    ));
    // Toast handled via return value if integrated, or implicitly by UI update
  };

  const getBatteryColor = (level: number) => {
    if (level > 50) return 'text-green-500';
    if (level > 20) return 'text-yellow-500';
    return 'text-red-500';
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fadeIn h-full flex flex-col">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Smart Building & IoT</h2>
          <p className="text-gray-500">Monitor and control connected devices.</p>
        </div>
        <button 
          onClick={setEcoMode}
          className="bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-lg font-bold shadow-lg shadow-green-200 transition flex items-center gap-2"
        >
          <Leaf className="w-5 h-5" /> Vacant Eco Mode
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
         <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
            <p className="text-gray-500 text-xs font-bold uppercase">Online Devices</p>
            <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              {devices.filter(d => d.status === 'Online').length}
              <span className="text-xs font-normal text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                {(devices.filter(d => d.status === 'Online').length / devices.length * 100).toFixed(0)}%
              </span>
            </h3>
         </div>
         <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm border-l-4 border-l-red-500">
            <p className="text-gray-500 text-xs font-bold uppercase">Offline</p>
            <h3 className="text-2xl font-bold text-red-600">{devices.filter(d => d.status === 'Offline').length}</h3>
         </div>
         <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm border-l-4 border-l-yellow-500">
            <p className="text-gray-500 text-xs font-bold uppercase">Low Battery</p>
            <h3 className="text-2xl font-bold text-yellow-600">{devices.filter(d => d.batteryLevel < 20).length}</h3>
         </div>
         <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
            <p className="text-gray-500 text-xs font-bold uppercase">Avg Temp</p>
            <h3 className="text-2xl font-bold text-indigo-600">74°F</h3>
         </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col min-h-[500px]">
        
        {/* Controls */}
        <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
           <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-500">Filter:</span>
              <select 
                value={selectedPropertyId}
                onChange={(e) => setSelectedPropertyId(e.target.value)}
                className="bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-sm font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option value="all">All Properties</option>
                {properties.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
              <select 
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-sm font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
              >
                <option value="all">All Devices</option>
                <option value="Lock">Locks</option>
                <option value="Thermostat">Thermostats</option>
                <option value="Camera">Cameras</option>
                <option value="Sensor">Sensors</option>
              </select>
           </div>
           
           <button className="text-gray-400 hover:text-indigo-600 transition">
             <RefreshCw className="w-5 h-5" />
           </button>
        </div>

        {/* Device Grid */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-y-auto">
           {filteredDevices.map(device => (
             <div key={device.id} className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition bg-gray-50/30 relative overflow-hidden">
                {/* Status Indicator */}
                <div className={`absolute top-0 left-0 w-1 h-full ${
                   device.status === 'Online' ? 'bg-green-500' : 'bg-red-500'
                }`}></div>

                <div className="flex justify-between items-start mb-4">
                   <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${
                         device.type === 'Lock' ? 'bg-blue-100 text-blue-600' :
                         device.type === 'Thermostat' ? 'bg-orange-100 text-orange-600' :
                         device.type === 'Camera' ? 'bg-purple-100 text-purple-600' :
                         'bg-gray-200 text-gray-600'
                      }`}>
                         {device.type === 'Lock' ? <Lock className="w-5 h-5" /> :
                          device.type === 'Thermostat' ? <Thermometer className="w-5 h-5" /> :
                          device.type === 'Camera' ? <Camera className="w-5 h-5" /> :
                          <Activity className="w-5 h-5" />}
                      </div>
                      <div>
                         <h4 className="font-bold text-gray-800 text-sm">{device.name}</h4>
                         <p className="text-xs text-gray-500">Unit {device.unitId}</p>
                      </div>
                   </div>
                   
                   <div className="flex items-center gap-1 text-xs font-medium">
                      {device.status === 'Online' ? <Wifi className="w-3 h-3 text-green-500" /> : <WifiOff className="w-3 h-3 text-red-500" />}
                      <span className={device.status === 'Online' ? 'text-green-600' : 'text-red-600'}>{device.status}</span>
                   </div>
                </div>

                {/* Device Controls */}
                <div className="bg-white rounded-lg border border-gray-200 p-4 mb-3 shadow-sm">
                   
                   {/* Smart Lock Control */}
                   {device.type === 'Lock' && (
                      <div className="flex items-center justify-between">
                         <span className="text-sm font-bold text-gray-700">Status</span>
                         <button 
                           onClick={() => toggleLock(device.id)}
                           className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase transition flex items-center gap-2 ${
                              device.state.locked 
                                ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                                : 'bg-red-100 text-red-700 hover:bg-red-200'
                           }`}
                         >
                            {device.state.locked ? <><Lock className="w-3 h-3" /> Locked</> : <><Unlock className="w-3 h-3" /> Unlocked</>}
                         </button>
                      </div>
                   )}

                   {/* Thermostat Control */}
                   {device.type === 'Thermostat' && (
                      <div className="flex items-center justify-between">
                         <div>
                            <span className="text-3xl font-bold text-gray-800">{device.state.temperature}°</span>
                            <span className="text-xs text-gray-500 block uppercase font-bold tracking-wide mt-1">Current</span>
                         </div>
                         <div className="text-right">
                            <span className="text-xl font-bold text-indigo-600">{device.state.targetTemperature}°</span>
                            <span className="text-xs text-indigo-400 block uppercase font-bold tracking-wide mt-1">Target</span>
                         </div>
                         <div className="flex flex-col gap-1">
                            <button className="p-1 bg-gray-100 hover:bg-gray-200 rounded text-gray-600 font-bold text-xs">▲</button>
                            <button className="p-1 bg-gray-100 hover:bg-gray-200 rounded text-gray-600 font-bold text-xs">▼</button>
                         </div>
                      </div>
                   )}

                   {/* Camera Preview */}
                   {device.type === 'Camera' && (
                      <div className="aspect-video bg-gray-900 rounded flex items-center justify-center relative overflow-hidden group cursor-pointer">
                         <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                            <span className="text-white text-xs font-bold border border-white px-2 py-1 rounded">View Feed</span>
                         </div>
                         <p className="text-gray-500 text-xs">Live Feed Preview</p>
                         <div className="absolute top-2 right-2 flex gap-1">
                            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                            <span className="text-[9px] text-white font-bold uppercase">Rec</span>
                         </div>
                      </div>
                   )}

                   {/* Sensor Status */}
                   {device.type === 'Sensor' && (
                      <div className="flex items-center gap-3">
                         <div className={`w-3 h-3 rounded-full ${device.state.leakDetected ? 'bg-red-500 animate-pulse' : 'bg-green-500'}`}></div>
                         <span className="text-sm font-medium text-gray-700">
                            {device.state.leakDetected ? 'LEAK DETECTED!' : 'All Clear'}
                         </span>
                      </div>
                   )}

                </div>

                <div className="flex justify-between items-center text-xs text-gray-400">
                   <div className="flex items-center gap-1">
                      <Battery className={`w-3 h-3 ${getBatteryColor(device.batteryLevel)}`} />
                      <span>{device.batteryLevel}%</span>
                   </div>
                   <span>Updated {new Date(device.lastUpdate).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                </div>

             </div>
           ))}
        </div>

      </div>
    </div>
  );
};