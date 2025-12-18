import React, { useState, useEffect, useMemo } from 'react';
import { Asset, Ticket } from '../types';
import { 
  QrCode, 
  Calendar, 
  AlertCircle, 
  CheckCircle, 
  Wrench, 
  History, 
  X,
  Search,
  Filter,
  DollarSign,
  TrendingDown,
  Activity
} from 'lucide-react';

interface AssetManagerProps {
  assets: Asset[];
  tickets: Ticket[];
  initialAssetId?: string | null;
}

export const AssetManager: React.FC<AssetManagerProps> = ({ assets, tickets, initialAssetId }) => {
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // Handle deep linking / initial selection
  useEffect(() => {
    if (initialAssetId) {
      const asset = assets.find(a => a.id === initialAssetId);
      if (asset) {
        setSelectedAsset(asset);
      }
    }
  }, [initialAssetId, assets]);

  const filteredAssets = assets.filter(asset => 
    asset.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    asset.serialNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Depreciation Logic
  const calculateDepreciation = (asset: Asset) => {
    if (!asset.purchasePrice || !asset.usefulLife) return null;
    
    const installDate = new Date(asset.installDate);
    const currentDate = new Date();
    const ageInYears = (currentDate.getTime() - installDate.getTime()) / (1000 * 60 * 60 * 24 * 365.25);
    
    // Straight Line Depreciation
    const yearlyDepreciation = asset.purchasePrice / asset.usefulLife;
    const totalDepreciation = yearlyDepreciation * ageInYears;
    const currentBookValue = Math.max(0, asset.purchasePrice - totalDepreciation);
    
    const percentageRemaining = Math.max(0, (currentBookValue / asset.purchasePrice) * 100);

    return {
      currentValue: currentBookValue,
      percentageRemaining,
      ageInYears,
      yearlyDepreciation
    };
  };

  return (
    <div className="flex h-full gap-6 animate-fadeIn">
      
      {/* Main Asset Grid */}
      <div className={`flex-1 flex flex-col transition-all duration-300 ${selectedAsset ? 'w-2/3 hidden md:flex' : 'w-full'}`}>
        
        {/* Toolbar */}
        <div className="flex justify-between items-center mb-6">
          <div className="relative">
             <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
             <input 
               type="text" 
               placeholder="Search assets..." 
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none w-64"
             />
          </div>
          <button className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50">
             <Filter className="w-4 h-4" /> Filter
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-y-auto pb-4">
          {filteredAssets.map(asset => (
            <div 
              key={asset.id}
              onClick={() => setSelectedAsset(asset)}
              className={`bg-white p-5 rounded-xl border cursor-pointer transition-all hover:shadow-lg group ${
                selectedAsset?.id === asset.id ? 'border-indigo-500 ring-2 ring-indigo-100 shadow-md' : 'border-gray-100 shadow-sm'
              }`}
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-lg ${
                   asset.status === 'Good' ? 'bg-green-50 text-green-600' : 
                   asset.status === 'Needs Maintenance' ? 'bg-orange-50 text-orange-600' : 'bg-red-50 text-red-600'
                }`}>
                  <Wrench className="w-6 h-6" />
                </div>
                <div className="text-right">
                  <span className={`inline-block px-2 py-1 rounded text-xs font-bold ${
                     asset.status === 'Good' ? 'bg-green-100 text-green-700' : 
                     asset.status === 'Needs Maintenance' ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {asset.status}
                  </span>
                </div>
              </div>
              
              <h3 className="font-bold text-gray-800 mb-1">{asset.name}</h3>
              <p className="text-xs text-gray-500 font-mono mb-4">SN: {asset.serialNumber}</p>
              
              <div className="flex items-center gap-4 text-xs text-gray-500 border-t border-gray-50 pt-4">
                 <span className="flex items-center gap-1">
                   <Calendar className="w-3 h-3" /> 
                   Exp: {new Date(asset.warrantyExpiry).toLocaleDateString()}
                 </span>
                 {asset.purchasePrice && (
                    <span className="flex items-center gap-1">
                      <DollarSign className="w-3 h-3" />
                      ${asset.purchasePrice.toLocaleString()}
                    </span>
                 )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Drawer */}
      {selectedAsset && (
        <div className="w-full md:w-[450px] bg-white md:border-l border-gray-200 h-full flex flex-col shadow-2xl animate-slideInRight z-20 absolute right-0 top-0 md:relative md:top-auto md:right-auto md:shadow-none">
          
          {/* Drawer Header */}
          <div className="p-6 border-b border-gray-100 flex justify-between items-start bg-gray-50">
            <div>
              <h2 className="text-lg font-bold text-gray-900">{selectedAsset.name}</h2>
              <p className="text-sm text-gray-500">{selectedAsset.serialNumber}</p>
            </div>
            <button 
              onClick={() => setSelectedAsset(null)}
              className="text-gray-400 hover:text-gray-600 p-1 hover:bg-gray-200 rounded-full transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            
            {/* QR Code Section */}
            <div className="bg-indigo-600 rounded-xl p-6 text-white text-center shadow-lg shadow-indigo-200">
               <div className="bg-white p-2 rounded-lg inline-block mb-3">
                 <QrCode className="w-24 h-24 text-black" />
               </div>
               <p className="text-sm font-medium text-indigo-100 mb-2">Scan to view maintenance history</p>
               <button className="text-xs bg-indigo-500 hover:bg-indigo-400 text-white px-3 py-1.5 rounded transition">
                 Print Tag
               </button>
            </div>

            {/* Financial Value & Depreciation - NEW */}
            {selectedAsset.purchasePrice && selectedAsset.usefulLife && (
              (() => {
                const dep = calculateDepreciation(selectedAsset);
                if (!dep) return null;
                return (
                  <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                    <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                       <TrendingDown className="w-5 h-5 text-indigo-600" />
                       Financial Value
                    </h3>
                    
                    <div className="flex justify-between items-end mb-2">
                       <div>
                         <p className="text-xs text-gray-500 uppercase tracking-wide">Current Book Value</p>
                         <h4 className="text-2xl font-bold text-gray-900">${dep.currentValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}</h4>
                       </div>
                       <div className="text-right">
                         <p className="text-xs text-gray-400">Original Cost</p>
                         <p className="text-sm font-medium text-gray-600 line-through">${selectedAsset.purchasePrice.toLocaleString()}</p>
                       </div>
                    </div>

                    <div className="w-full bg-gray-100 rounded-full h-2 mb-4 overflow-hidden">
                       <div 
                          className={`h-full rounded-full transition-all duration-1000 ${
                            dep.percentageRemaining > 50 ? 'bg-green-500' : dep.percentageRemaining > 20 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${dep.percentageRemaining}%` }}
                       ></div>
                    </div>

                    <div className="flex justify-between text-xs text-gray-500 bg-gray-50 p-3 rounded-lg">
                       <div>
                         <span className="block font-semibold text-gray-700">{dep.ageInYears.toFixed(1)} Yrs</span>
                         Age
                       </div>
                       <div>
                         <span className="block font-semibold text-gray-700">{selectedAsset.usefulLife} Yrs</span>
                         Useful Life
                       </div>
                       <div>
                         <span className="block font-semibold text-red-600">-${dep.yearlyDepreciation.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                         Depr. / Yr
                       </div>
                    </div>
                  </div>
                );
              })()
            )}

            {/* Asset Stats */}
            <div className="grid grid-cols-2 gap-4">
               <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                 <span className="text-xs text-gray-500 block mb-1">Install Date</span>
                 <span className="font-semibold text-sm text-gray-800">{new Date(selectedAsset.installDate).toLocaleDateString()}</span>
               </div>
               <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                 <span className="text-xs text-gray-500 block mb-1">Warranty</span>
                 <span className={`font-semibold text-sm ${
                   new Date(selectedAsset.warrantyExpiry) < new Date() ? 'text-red-600' : 'text-green-600'
                 }`}>
                   {new Date(selectedAsset.warrantyExpiry) < new Date() ? 'Expired' : 'Active'}
                 </span>
               </div>
            </div>

            {/* Maintenance History */}
            <div>
               <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                 <History className="w-4 h-4 text-gray-400" /> Maintenance History
               </h3>
               <div className="space-y-3">
                  {tickets.filter(t => t.assetId === selectedAsset.id).length > 0 ? (
                    tickets.filter(t => t.assetId === selectedAsset.id).map(ticket => (
                      <div key={ticket.id} className="border border-gray-100 rounded-lg p-3 hover:bg-gray-50 transition">
                         <div className="flex justify-between items-start mb-1">
                           <span className="text-xs font-medium text-gray-500">{new Date(ticket.createdAt).toLocaleDateString()}</span>
                           <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold uppercase ${
                              ticket.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                           }`}>
                             {ticket.status}
                           </span>
                         </div>
                         <p className="text-sm font-semibold text-gray-800 mb-1">{ticket.title}</p>
                         <p className="text-xs text-gray-500 line-clamp-2">{ticket.description}</p>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-6 bg-gray-50 rounded-lg border border-dashed border-gray-200">
                      <CheckCircle className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                      <p className="text-xs text-gray-500">No maintenance records found.</p>
                    </div>
                  )}
               </div>
            </div>

          </div>
          
          {/* Footer Actions */}
          <div className="p-4 border-t border-gray-200 bg-gray-50">
            <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg text-sm font-medium transition shadow-sm">
               Schedule Maintenance
            </button>
          </div>

        </div>
      )}

    </div>
  );
};