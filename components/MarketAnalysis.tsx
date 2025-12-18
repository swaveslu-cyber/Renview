import React, { useState, useMemo } from 'react';
import { Property, MarketComp, InvestmentProperty } from '../types';
import { 
  Map as MapIcon, 
  Search, 
  Filter, 
  DollarSign, 
  BarChart2,
  TrendingUp,
  Building,
  ExternalLink,
  Calculator,
  Sparkles,
  Loader2
} from 'lucide-react';
import { estimateRent, AIRentEstimate } from '../services/aiService';

interface MarketAnalysisProps {
  properties: Property[];
  comps: MarketComp[];
  investments: InvestmentProperty[];
}

export const MarketAnalysis: React.FC<MarketAnalysisProps> = ({ properties, comps, investments }) => {
  const [activeTab, setActiveTab] = useState<'comps' | 'investments'>('comps');
  
  // Estimator State
  const [estSpecs, setEstSpecs] = useState({ beds: '2', baths: '2', sqft: '1000' });
  const [estimate, setEstimate] = useState<AIRentEstimate | null>(null);
  const [isEstimating, setIsEstimating] = useState(false);

  // Market Averages (mocked for demo)
  const marketAvgRentPerSqFt = 3.25;
  const marketAvgOccupancy = 94;

  // Your Portfolio Averages
  const portfolioAvgOccupancy = useMemo(() => {
    if (properties.length === 0) return 0;
    const total = properties.reduce((acc, p) => acc + p.occupancyRate, 0);
    return (total / properties.length).toFixed(1);
  }, [properties]);
  
  // A simplified mock calculation for portfolio rent/sqft
  const portfolioAvgRentPerSqFt = 3.10;

  const handleEstimate = async () => {
    setIsEstimating(true);
    const specsStr = `${estSpecs.beds} Beds, ${estSpecs.baths} Baths, ${estSpecs.sqft} SqFt`;
    const compsStr = comps.map(c => `${c.bedrooms}bd/${c.bathrooms}ba ${c.sqft}sqft @ $${c.rent}`).join('; ');
    
    const result = await estimateRent(specsStr, compsStr);
    setEstimate(result);
    setIsEstimating(false);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-fadeIn h-full flex flex-col">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Market Analysis</h2>
          <p className="text-gray-500">Benchmark your portfolio and find new opportunities.</p>
        </div>
      </div>
      
      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* Main Content Area */}
        <div className="flex-1 space-y-6">
           
           {/* Benchmark Section */}
           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                 <p className="text-gray-500 text-xs font-medium uppercase">Portfolio Avg. Occupancy</p>
                 <div className="flex items-end gap-2">
                   <h3 className="text-2xl font-bold text-gray-800">{portfolioAvgOccupancy}%</h3>
                 </div>
              </div>
              <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                 <p className="text-gray-500 text-xs font-medium uppercase">Market Avg. Occupancy</p>
                 <h3 className="text-2xl font-bold text-indigo-600">{marketAvgOccupancy}%</h3>
              </div>
              <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                 <p className="text-gray-500 text-xs font-medium uppercase">Rent / SqFt Delta</p>
                 <h3 className="text-2xl font-bold text-red-500">
                   -${(marketAvgRentPerSqFt - portfolioAvgRentPerSqFt).toFixed(2)}
                 </h3>
                 <span className="text-xs text-red-500">Below Market</span>
              </div>
           </div>

           <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex-1 flex flex-col min-h-[500px]">
             {/* Tabs */}
             <div className="flex border-b border-gray-100">
                <button
                  onClick={() => setActiveTab('comps')}
                  className={`px-6 py-4 text-sm font-bold flex items-center gap-2 border-b-2 transition ${
                    activeTab === 'comps' ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50' : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <BarChart2 className="w-4 h-4" /> Rent Comparables
                </button>
                <button
                  onClick={() => setActiveTab('investments')}
                  className={`px-6 py-4 text-sm font-bold flex items-center gap-2 border-b-2 transition ${
                    activeTab === 'investments' ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50' : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <TrendingUp className="w-4 h-4" /> Investment Opportunities
                </button>
             </div>
             
             <div className="p-6 overflow-y-auto">
               {activeTab === 'comps' && (
                 <div className="overflow-x-auto">
                    <table className="w-full text-left">
                       <thead>
                          <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                             <th className="px-4 py-3 font-semibold">Address</th>
                             <th className="px-4 py-3 font-semibold">Rent</th>
                             <th className="px-4 py-3 font-semibold">$/SqFt</th>
                             <th className="px-4 py-3 font-semibold">Beds/Baths</th>
                             <th className="px-4 py-3 font-semibold">Days on Market</th>
                             <th className="px-4 py-3 font-semibold">Source</th>
                          </tr>
                       </thead>
                       <tbody className="divide-y divide-gray-100">
                          {comps.map(c => (
                            <tr key={c.id} className="hover:bg-gray-50 transition">
                               <td className="px-4 py-3 font-medium text-gray-800">{c.address}</td>
                               <td className="px-4 py-3 text-green-600 font-bold">${c.rent.toLocaleString()}</td>
                               <td className="px-4 py-3 text-gray-600">${(c.rent / c.sqft).toFixed(2)}</td>
                               <td className="px-4 py-3 text-gray-600">{c.bedrooms}bd / {c.bathrooms}ba</td>
                               <td className="px-4 py-3 text-gray-600">{c.daysOnMarket}</td>
                               <td className="px-4 py-3 text-blue-600 font-medium">{c.source}</td>
                            </tr>
                          ))}
                       </tbody>
                    </table>
                 </div>
               )}

               {activeTab === 'investments' && (
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {investments.map(inv => (
                      <div key={inv.id} className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition group">
                         <div className="flex justify-between items-start mb-2">
                            <h3 className="font-bold text-gray-800 text-lg">{inv.address}</h3>
                            <span className={`px-2 py-1 text-xs font-bold rounded-full ${
                               inv.status === 'For Sale' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                            }`}>
                               {inv.status}
                            </span>
                         </div>
                         
                         <div className="grid grid-cols-3 gap-4 my-4 text-center">
                            <div className="bg-gray-50 p-2 rounded-lg">
                               <p className="text-xs text-gray-500 uppercase font-bold">Price</p>
                               <p className="text-lg font-bold text-gray-800">${(inv.price / 1000000).toFixed(2)}M</p>
                            </div>
                            <div className="bg-gray-50 p-2 rounded-lg">
                               <p className="text-xs text-gray-500 uppercase font-bold">Cap Rate</p>
                               <p className="text-lg font-bold text-indigo-600">{inv.capRate}%</p>
                            </div>
                            <div className="bg-gray-50 p-2 rounded-lg">
                               <p className="text-xs text-gray-500 uppercase font-bold">Units</p>
                               <p className="text-lg font-bold text-gray-800">{inv.units}</p>
                            </div>
                         </div>

                         <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                            <p className="text-sm text-gray-600">
                              Est. NOI: <span className="font-bold">${inv.noi.toLocaleString()}/yr</span>
                            </p>
                            <button className="text-indigo-600 text-sm font-bold hover:underline flex items-center gap-1">
                               View Listing <ExternalLink className="w-3 h-3" />
                            </button>
                         </div>
                      </div>
                    ))}
                 </div>
               )}
             </div>
           </div>
        </div>

        {/* AI Estimator Sidebar */}
        <div className="w-full lg:w-80 space-y-6">
           <div className="bg-gradient-to-br from-indigo-900 to-indigo-800 rounded-xl p-6 text-white shadow-xl">
              <h3 className="font-bold text-lg mb-1 flex items-center gap-2">
                 <Calculator className="w-5 h-5 text-indigo-300" /> Rent Estimator
              </h3>
              <p className="text-xs text-indigo-200 mb-6">Powered by Gemini AI Analysis</p>
              
              <div className="space-y-3">
                 <div>
                    <label className="block text-xs font-bold text-indigo-300 uppercase mb-1">Bedrooms</label>
                    <input 
                      type="number" 
                      value={estSpecs.beds}
                      onChange={(e) => setEstSpecs({...estSpecs, beds: e.target.value})}
                      className="w-full bg-white/10 border border-indigo-700 rounded-lg p-2 text-sm text-white focus:outline-none focus:border-indigo-400" 
                    />
                 </div>
                 <div>
                    <label className="block text-xs font-bold text-indigo-300 uppercase mb-1">Bathrooms</label>
                    <input 
                      type="number" 
                      value={estSpecs.baths}
                      onChange={(e) => setEstSpecs({...estSpecs, baths: e.target.value})}
                      className="w-full bg-white/10 border border-indigo-700 rounded-lg p-2 text-sm text-white focus:outline-none focus:border-indigo-400" 
                    />
                 </div>
                 <div>
                    <label className="block text-xs font-bold text-indigo-300 uppercase mb-1">Square Footage</label>
                    <input 
                      type="number" 
                      value={estSpecs.sqft}
                      onChange={(e) => setEstSpecs({...estSpecs, sqft: e.target.value})}
                      className="w-full bg-white/10 border border-indigo-700 rounded-lg p-2 text-sm text-white focus:outline-none focus:border-indigo-400" 
                    />
                 </div>
                 <button 
                   onClick={handleEstimate}
                   disabled={isEstimating}
                   className="w-full bg-white text-indigo-900 py-2 rounded-lg font-bold hover:bg-indigo-50 transition flex items-center justify-center gap-2 mt-2 disabled:opacity-70"
                 >
                   {isEstimating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />} 
                   {isEstimating ? 'Analyzing...' : 'Calculate'}
                 </button>
              </div>

              {estimate && (
                 <div className="mt-6 pt-6 border-t border-indigo-700 animate-fadeIn">
                    <div className="text-center mb-4">
                       <span className="text-xs text-indigo-300 uppercase">Optimal Rent</span>
                       <h4 className="text-3xl font-bold text-white">${estimate.optimalRent.toLocaleString()}</h4>
                       <span className="text-xs text-indigo-200">Range: ${estimate.minRent} - ${estimate.maxRent}</span>
                    </div>
                    <div className="bg-black/20 p-3 rounded-lg text-xs text-indigo-100 leading-relaxed">
                       <p className="font-bold mb-1 flex items-center gap-1">
                          <TrendingUp className="w-3 h-3" /> Analysis ({Math.round(estimate.confidence * 100)}% Conf.)
                       </p>
                       {estimate.reasoning}
                    </div>
                 </div>
              )}
           </div>
        </div>

      </div>
    </div>
  );
};