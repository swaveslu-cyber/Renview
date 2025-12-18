import React, { useState } from 'react';
import { Property } from '../types';
import { Building, Map as MapIcon, Plus, LayoutGrid, CheckCircle } from 'lucide-react';

interface PortfolioMapViewProps {
  properties: Property[];
  onManageProperty: (propertyId: string) => void;
  onAddProperty: () => void;
  isOwnerView?: boolean;
}

// Bounding box for continental US for mapping coordinates
const LAT_MIN = 24, LAT_MAX = 50, LON_MIN = -125, LON_MAX = -67;

const getPinPosition = (lat: number, lon: number) => {
  const left = ((lon - LON_MIN) / (LON_MAX - LON_MIN)) * 100;
  const top = ((LAT_MAX - lat) / (LAT_MAX - LAT_MIN)) * 100;
  return { left: `${left}%`, top: `${top}%` };
};

export const PortfolioMapView: React.FC<PortfolioMapViewProps> = ({ 
  properties, 
  onManageProperty, 
  onAddProperty, 
  isOwnerView 
}) => {
  const [viewMode, setViewMode] = useState<'map' | 'grid'>('map');
  const [hoveredPropertyId, setHoveredPropertyId] = useState<string | null>(null);

  return (
    <div className="space-y-6 animate-fadeIn h-full flex flex-col">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Portfolio</h1>
          <p className="text-gray-500">{properties.length} properties managed</p>
        </div>
        <div className="flex bg-gray-100 p-1 rounded-lg">
           <button 
             onClick={() => setViewMode('map')}
             className={`p-2 rounded transition ${viewMode === 'map' ? 'bg-white shadow text-indigo-600' : 'text-gray-500'}`}
           >
             <MapIcon className="w-4 h-4" />
           </button>
           <button 
             onClick={() => setViewMode('grid')}
             className={`p-2 rounded transition ${viewMode === 'grid' ? 'bg-white shadow text-indigo-600' : 'text-gray-500'}`}
           >
             <LayoutGrid className="w-4 h-4" />
           </button>
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map(p => (
            <div key={p.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden group">
              <img src={p.image} alt={p.name} className="h-40 w-full object-cover group-hover:scale-105 transition-transform duration-300" />
              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-800">{p.name}</h3>
                <p className="text-sm text-gray-500 mb-3 truncate">{p.address}</p>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600">{p.units} Units</span>
                  <span className={`font-bold ${p.occupancyRate > 90 ? 'text-green-600' : 'text-orange-500'}`}>{p.occupancyRate}% Occupied</span>
                </div>
                {!isOwnerView && (
                   <button 
                     onClick={() => onManageProperty(p.id)}
                     className="w-full mt-4 bg-indigo-50 text-indigo-700 font-bold py-2 rounded-lg hover:bg-indigo-100 transition"
                   >
                     Manage
                   </button>
                )}
              </div>
            </div>
          ))}
          {!isOwnerView && (
            <div 
              onClick={onAddProperty}
              className="border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center text-gray-400 hover:border-indigo-300 hover:bg-indigo-50 transition cursor-pointer min-h-[300px]"
            >
              <Plus className="w-8 h-8 mb-2" />
              <span className="font-bold">Add New Property</span>
            </div>
          )}
        </div>
      ) : (
        <div className="bg-gray-200 rounded-xl p-8 text-center h-full flex flex-col items-center justify-center border-2 border-dashed border-gray-300 relative overflow-hidden flex-1 shadow-inner">
          <div className="absolute inset-0 bg-gray-100 z-0">
             {/* Simple background grid */}
             <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:2rem_2rem] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_30%,transparent_100%)]"></div>
          </div>
          
          <div className="absolute inset-0 w-full h-full z-10">
            {properties.map(p => {
              if (!p.latitude || !p.longitude) return null;
              const { left, top } = getPinPosition(p.latitude, p.longitude);
              const isHovered = hoveredPropertyId === p.id;

              return (
                <div 
                  key={p.id} 
                  className="absolute" 
                  style={{ left, top, transform: 'translate(-50%, -50%)' }}
                  onMouseEnter={() => setHoveredPropertyId(p.id)}
                  onMouseLeave={() => setHoveredPropertyId(null)}
                >
                  <div className={`w-4 h-4 rounded-full border-2 border-white cursor-pointer transition-transform duration-200 ${isHovered ? 'scale-150' : ''} ${
                     p.occupancyRate > 95 ? 'bg-green-500' : p.occupancyRate > 85 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}>
                    <div className="absolute inset-0 rounded-full animate-ping opacity-50" style={{ backgroundColor: p.occupancyRate > 95 ? '#22c55e' : p.occupancyRate > 85 ? '#eab308' : '#ef4444' }}></div>
                  </div>
                  
                  {isHovered && (
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 bg-white rounded-lg shadow-2xl p-3 text-left animate-fadeIn z-20 border border-gray-200">
                       <h4 className="font-bold text-sm text-gray-800">{p.name}</h4>
                       <p className="text-xs text-gray-500 mb-2">{p.units} units</p>
                       <div className="flex justify-between items-center text-xs">
                          <span className="font-bold text-green-600">{p.occupancyRate}% Occupied</span>
                          {!isOwnerView && (
                             <button 
                               onClick={() => onManageProperty(p.id)}
                               className="bg-indigo-500 text-white px-2 py-1 rounded-md font-bold hover:bg-indigo-600"
                             >
                               Manage
                             </button>
                          )}
                       </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="relative z-20 bg-white/80 backdrop-blur-sm p-4 rounded-lg shadow-md border border-gray-200">
             <h2 className="text-lg font-bold text-gray-700">Portfolio Map View</h2>
             <p className="text-sm text-gray-500">Hover over a pin for details</p>
          </div>

        </div>
      )}
    </div>
  );
};