import React, { useState } from 'react';
import { Property, ParkingSpot, Vehicle } from '../types';
import { 
  Car, 
  Search, 
  Filter, 
  MapPin, 
  Plus, 
  MoreHorizontal,
  CheckCircle,
  AlertCircle,
  X,
  CreditCard
} from 'lucide-react';

interface ParkingManagerProps {
  properties: Property[];
  spots: ParkingSpot[];
  vehicles: Vehicle[];
}

export const ParkingManager: React.FC<ParkingManagerProps> = ({ properties, spots: initialSpots, vehicles: initialVehicles }) => {
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>(properties[0]?.id || '');
  const [spots, setSpots] = useState<ParkingSpot[]>(initialSpots);
  const [vehicles, setVehicles] = useState<Vehicle[]>(initialVehicles);
  const [activeTab, setActiveTab] = useState<'map' | 'vehicles'>('map');
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedSpot, setSelectedSpot] = useState<ParkingSpot | null>(null);

  const currentSpots = spots.filter(s => s.propertyId === selectedPropertyId);
  const currentVehicles = vehicles.filter(v => v.propertyId === selectedPropertyId);

  const getStatusColor = (status: ParkingSpot['status']) => {
    switch (status) {
      case 'Available': return 'bg-green-100 text-green-700 border-green-200';
      case 'Occupied': return 'bg-red-100 text-red-700 border-red-200';
      case 'Reserved': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const handleSpotClick = (spot: ParkingSpot) => {
    setSelectedSpot(spot);
    setShowAssignModal(true);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fadeIn h-full flex flex-col">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Parking Management</h2>
          <p className="text-gray-500">Manage garage assignments and vehicle permits.</p>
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
             <Plus className="w-4 h-4" /> Add Vehicle
           </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
         <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-lg"><Car className="w-6 h-6" /></div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase">Total Spots</p>
              <h3 className="text-2xl font-bold text-gray-800">{currentSpots.length}</h3>
            </div>
         </div>
         <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-green-50 text-green-600 rounded-lg"><CheckCircle className="w-6 h-6" /></div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase">Available</p>
              <h3 className="text-2xl font-bold text-gray-800">{currentSpots.filter(s => s.status === 'Available').length}</h3>
            </div>
         </div>
         <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-red-50 text-red-600 rounded-lg"><AlertCircle className="w-6 h-6" /></div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase">Occupied</p>
              <h3 className="text-2xl font-bold text-gray-800">{currentSpots.filter(s => s.status === 'Occupied').length}</h3>
            </div>
         </div>
         <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-lg"><CreditCard className="w-6 h-6" /></div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase">Permits Active</p>
              <h3 className="text-2xl font-bold text-gray-800">{currentVehicles.length}</h3>
            </div>
         </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col min-h-[500px]">
        
        {/* Tabs */}
        <div className="flex border-b border-gray-100">
           <button
             onClick={() => setActiveTab('map')}
             className={`px-6 py-4 text-sm font-bold flex items-center gap-2 border-b-2 transition ${
               activeTab === 'map' ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50' : 'border-transparent text-gray-500 hover:text-gray-700'
             }`}
           >
             <MapPin className="w-4 h-4" /> Garage Map
           </button>
           <button
             onClick={() => setActiveTab('vehicles')}
             className={`px-6 py-4 text-sm font-bold flex items-center gap-2 border-b-2 transition ${
               activeTab === 'vehicles' ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50' : 'border-transparent text-gray-500 hover:text-gray-700'
             }`}
           >
             <Car className="w-4 h-4" /> Vehicle Registry
           </button>
        </div>

        <div className="p-6 overflow-y-auto">
           {activeTab === 'map' && (
             <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {currentSpots.map(spot => (
                  <div 
                    key={spot.id} 
                    onClick={() => handleSpotClick(spot)}
                    className={`aspect-square rounded-lg border-2 flex flex-col items-center justify-center p-2 cursor-pointer transition hover:shadow-md relative group ${getStatusColor(spot.status)}`}
                  >
                     <span className="text-lg font-bold mb-1">{spot.number}</span>
                     <span className="text-[10px] font-bold uppercase">{spot.type}</span>
                     
                     {spot.vehicleId && (
                       <div className="mt-2 text-center">
                          <Car className="w-5 h-5 mx-auto opacity-50" />
                          <span className="text-[10px] block mt-1 font-mono">
                             {vehicles.find(v => v.id === spot.vehicleId)?.plate || 'Unknown'}
                          </span>
                       </div>
                     )}

                     {spot.status === 'Available' && (
                        <div className="absolute inset-0 bg-white/80 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
                           <span className="text-xs font-bold text-indigo-600">Assign</span>
                        </div>
                     )}
                  </div>
                ))}
                
                {/* Empty State for Demo Grid Feel */}
                {currentSpots.length === 0 && (
                   <div className="col-span-full text-center py-12 text-gray-400">
                      No parking spots configured for this property.
                   </div>
                )}
             </div>
           )}

           {activeTab === 'vehicles' && (
             <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                   <thead>
                      <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                         <th className="px-6 py-4 font-semibold">Plate</th>
                         <th className="px-6 py-4 font-semibold">Owner</th>
                         <th className="px-6 py-4 font-semibold">Vehicle</th>
                         <th className="px-6 py-4 font-semibold">Unit</th>
                         <th className="px-6 py-4 font-semibold">Permit #</th>
                         <th className="px-6 py-4 font-semibold text-right">Actions</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-100">
                      {currentVehicles.map(v => (
                        <tr key={v.id} className="hover:bg-gray-50 transition">
                           <td className="px-6 py-4 font-mono font-bold text-gray-800">{v.plate}</td>
                           <td className="px-6 py-4 text-sm font-medium text-gray-700">{v.ownerName}</td>
                           <td className="px-6 py-4 text-sm text-gray-600">{v.color} {v.make} {v.model}</td>
                           <td className="px-6 py-4 text-sm text-gray-600">{v.unitId}</td>
                           <td className="px-6 py-4">
                              <span className="bg-indigo-50 text-indigo-700 px-2 py-1 rounded text-xs font-bold font-mono">
                                 {v.permitNumber || 'N/A'}
                              </span>
                           </td>
                           <td className="px-6 py-4 text-right">
                              <button className="text-gray-400 hover:text-gray-600">
                                 <MoreHorizontal className="w-4 h-4" />
                              </button>
                           </td>
                        </tr>
                      ))}
                   </tbody>
                </table>
             </div>
           )}
        </div>

      </div>

      {/* Assign Modal */}
      {showAssignModal && selectedSpot && (
         <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden">
               <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                  <h3 className="font-bold text-gray-800 text-lg">Spot {selectedSpot.number}</h3>
                  <button onClick={() => setShowAssignModal(false)} className="text-gray-400 hover:text-gray-600">
                     <X className="w-5 h-5" />
                  </button>
               </div>
               <div className="p-6 space-y-4">
                  <div>
                     <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Status</label>
                     <select 
                       className="w-full border border-gray-300 rounded-lg p-2 text-sm"
                       defaultValue={selectedSpot.status}
                     >
                        <option value="Available">Available</option>
                        <option value="Occupied">Occupied</option>
                        <option value="Reserved">Reserved</option>
                     </select>
                  </div>
                  <div>
                     <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Assign to Unit</label>
                     <input type="text" className="w-full border border-gray-300 rounded-lg p-2 text-sm" placeholder="e.g. 402" defaultValue={selectedSpot.unitId} />
                  </div>
                  <div>
                     <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Vehicle</label>
                     <select className="w-full border border-gray-300 rounded-lg p-2 text-sm">
                        <option value="">Select Vehicle...</option>
                        {currentVehicles.map(v => (
                           <option key={v.id} value={v.id} selected={v.id === selectedSpot.vehicleId}>{v.plate} - {v.ownerName}</option>
                        ))}
                     </select>
                  </div>
                  <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 rounded-lg mt-2">
                     Save Assignment
                  </button>
               </div>
            </div>
         </div>
      )}

    </div>
  );
};