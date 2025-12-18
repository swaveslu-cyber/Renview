import React, { useState } from 'react';
import { Property, Listing, MarketingSiteConfig } from '../types';
import { 
  Monitor, 
  Smartphone, 
  Globe, 
  Save, 
  Eye, 
  Layout, 
  Image as ImageIcon, 
  Type, 
  MapPin, 
  Check, 
  ArrowRight,
  ExternalLink
} from 'lucide-react';

interface MarketingSiteBuilderProps {
  properties: Property[];
  listings: Listing[];
}

export const MarketingSiteBuilder: React.FC<MarketingSiteBuilderProps> = ({ properties, listings }) => {
  const [selectedPropertyId, setSelectedPropertyId] = useState(properties[0]?.id || '');
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  
  const currentProperty = properties.find(p => p.id === selectedPropertyId);
  const activeListings = listings.filter(l => l.propertyId === selectedPropertyId && l.status === 'Active');

  const [config, setConfig] = useState<MarketingSiteConfig>({
    propertyId: selectedPropertyId,
    headline: 'Luxury Living Reimagined',
    subheadline: 'Experience the best of city life with premium amenities and modern design.',
    primaryColor: '#4f46e5',
    showAmenities: true,
    showFloorplans: true,
    contactEmail: 'leasing@propstream.com'
  });

  // Update config when property changes (mock reset or load)
  const handlePropertyChange = (id: string) => {
    setSelectedPropertyId(id);
    setConfig(prev => ({ ...prev, propertyId: id }));
  };

  const handlePublish = () => {
    // In a real app this would trigger deployment or API
    console.log("Published site for " + currentProperty?.name);
  };

  if (!currentProperty) return <div>No properties available</div>;

  return (
    <div className="h-full flex flex-col animate-fadeIn">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Site Builder</h2>
          <p className="text-gray-500">Design and publish your property's public website.</p>
        </div>
        <div className="flex gap-3">
           <div className="flex bg-gray-100 p-1 rounded-lg">
              <button 
                onClick={() => setViewMode('desktop')}
                className={`p-2 rounded transition ${viewMode === 'desktop' ? 'bg-white shadow text-indigo-600' : 'text-gray-500'}`}
              >
                <Monitor className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setViewMode('mobile')}
                className={`p-2 rounded transition ${viewMode === 'mobile' ? 'bg-white shadow text-indigo-600' : 'text-gray-500'}`}
              >
                <Smartphone className="w-4 h-4" />
              </button>
           </div>
           <button 
             onClick={handlePublish}
             className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-bold shadow-lg shadow-indigo-200 transition flex items-center gap-2"
           >
             <Globe className="w-4 h-4" /> Publish Site
           </button>
        </div>
      </div>

      <div className="flex-1 flex gap-6 overflow-hidden">
        
        {/* Editor Sidebar */}
        <div className="w-80 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col overflow-y-auto shrink-0">
           <div className="p-5 border-b border-gray-100">
              <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Select Property</label>
              <select 
                value={selectedPropertyId}
                onChange={(e) => handlePropertyChange(e.target.value)}
                className="w-full border border-gray-200 rounded-lg p-2 text-sm bg-gray-50"
              >
                {properties.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
           </div>

           <div className="p-5 space-y-6">
              
              {/* Branding */}
              <div className="space-y-4">
                 <h4 className="font-bold text-gray-800 flex items-center gap-2 text-sm">
                   <Layout className="w-4 h-4 text-indigo-500" /> Branding
                 </h4>
                 <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Headline</label>
                    <input 
                      type="text" 
                      value={config.headline}
                      onChange={(e) => setConfig({...config, headline: e.target.value})}
                      className="w-full border border-gray-200 rounded-lg p-2 text-sm"
                    />
                 </div>
                 <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Accent Color</label>
                    <div className="flex gap-2">
                       {['#4f46e5', '#059669', '#dc2626', '#d97706', '#0891b2'].map(c => (
                         <button 
                           key={c}
                           onClick={() => setConfig({...config, primaryColor: c})}
                           className={`w-6 h-6 rounded-full border-2 transition ${config.primaryColor === c ? 'border-gray-800 scale-110' : 'border-transparent'}`}
                           style={{ backgroundColor: c }}
                         />
                       ))}
                    </div>
                 </div>
              </div>

              {/* Sections */}
              <div className="space-y-4 pt-4 border-t border-gray-100">
                 <h4 className="font-bold text-gray-800 flex items-center gap-2 text-sm">
                   <Eye className="w-4 h-4 text-indigo-500" /> Sections
                 </h4>
                 <label className="flex items-center gap-3 p-2 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input 
                      type="checkbox" 
                      checked={config.showAmenities}
                      onChange={(e) => setConfig({...config, showAmenities: e.target.checked})}
                      className="rounded text-indigo-600"
                    />
                    <span className="text-sm font-medium text-gray-700">Amenities Grid</span>
                 </label>
                 <label className="flex items-center gap-3 p-2 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                    <input 
                      type="checkbox" 
                      checked={config.showFloorplans}
                      onChange={(e) => setConfig({...config, showFloorplans: e.target.checked})}
                      className="rounded text-indigo-600"
                    />
                    <span className="text-sm font-medium text-gray-700">Active Listings</span>
                 </label>
              </div>

              {/* Contact */}
              <div className="space-y-4 pt-4 border-t border-gray-100">
                 <h4 className="font-bold text-gray-800 flex items-center gap-2 text-sm">
                   <Type className="w-4 h-4 text-indigo-500" /> Contact
                 </h4>
                 <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1">Leasing Email</label>
                    <input 
                      type="email" 
                      value={config.contactEmail}
                      onChange={(e) => setConfig({...config, contactEmail: e.target.value})}
                      className="w-full border border-gray-200 rounded-lg p-2 text-sm"
                    />
                 </div>
              </div>

           </div>
        </div>

        {/* Live Preview Area */}
        <div className="flex-1 bg-gray-100 rounded-xl overflow-hidden shadow-inner flex items-center justify-center p-8">
           <div 
             className={`bg-white shadow-2xl transition-all duration-300 overflow-y-auto ${
               viewMode === 'mobile' ? 'w-[375px] h-[667px] rounded-3xl border-8 border-gray-800' : 'w-full h-full rounded-lg border border-gray-200'
             }`}
           >
              {/* === MOCK WEBSITE RENDER START === */}
              
              {/* Nav */}
              <nav className="flex justify-between items-center p-4 border-b border-gray-100 sticky top-0 bg-white/95 backdrop-blur z-10">
                 <div className="font-bold text-lg" style={{ color: config.primaryColor }}>
                    {currentProperty.name}
                 </div>
                 <button 
                   className="text-xs font-bold text-white px-3 py-1.5 rounded"
                   style={{ backgroundColor: config.primaryColor }}
                 >
                   Apply Now
                 </button>
              </nav>

              {/* Hero */}
              <div className="relative h-64 md:h-80 w-full overflow-hidden">
                 <img src={currentProperty.image} alt="Hero" className="w-full h-full object-cover" />
                 <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center p-6 text-white">
                    <h1 className="text-3xl font-bold mb-2 shadow-sm">{config.headline}</h1>
                    <p className="text-sm md:text-base opacity-90 max-w-md shadow-sm">{config.subheadline}</p>
                 </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 p-6 bg-gray-50 border-b border-gray-100 text-center">
                 <div>
                    <span className="block font-bold text-gray-800 text-lg">{currentProperty.units}</span>
                    <span className="text-xs text-gray-500 uppercase tracking-wide">Units</span>
                 </div>
                 <div>
                    <span className="block font-bold text-gray-800 text-lg">98%</span>
                    <span className="text-xs text-gray-500 uppercase tracking-wide">Walk Score</span>
                 </div>
                 <div>
                    <span className="block font-bold text-gray-800 text-lg">24/7</span>
                    <span className="text-xs text-gray-500 uppercase tracking-wide">Concierge</span>
                 </div>
              </div>

              {/* Listings */}
              {config.showFloorplans && (
                <div className="p-6">
                   <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">Available Homes</h3>
                   {activeListings.length > 0 ? (
                     <div className="space-y-4">
                        {activeListings.map(listing => (
                          <div key={listing.id} className="border border-gray-200 rounded-lg p-4 flex justify-between items-center hover:shadow-md transition">
                             <div>
                                <h4 className="font-bold text-gray-800">Unit {listing.unitId}</h4>
                                <p className="text-sm text-gray-500">{listing.bedrooms} Bed / {listing.bathrooms} Bath • {listing.sqFt} sqft</p>
                             </div>
                             <div className="text-right">
                                <p className="font-bold text-lg" style={{ color: config.primaryColor }}>${listing.marketRent}/mo</p>
                                <button className="text-xs underline text-gray-500 hover:text-gray-800">View Details</button>
                             </div>
                          </div>
                        ))}
                     </div>
                   ) : (
                     <div className="text-center p-8 bg-gray-50 rounded-lg border border-dashed border-gray-200">
                        <p className="text-gray-500">No units currently available. Join our waitlist.</p>
                     </div>
                   )}
                </div>
              )}

              {/* Amenities */}
              {config.showAmenities && (
                <div className="p-6 bg-gray-50">
                   <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">Building Amenities</h3>
                   <div className="grid grid-cols-2 gap-4">
                      {['Fitness Center', 'Rooftop Lounge', 'Co-working Space', 'Pet Spa'].map(amenity => (
                        <div key={amenity} className="flex items-center gap-2 p-3 bg-white rounded-lg shadow-sm">
                           <Check className="w-4 h-4 text-green-500" />
                           <span className="text-sm font-medium text-gray-700">{amenity}</span>
                        </div>
                      ))}
                   </div>
                </div>
              )}

              {/* Footer */}
              <div className="bg-gray-900 text-white p-8 text-center">
                 <h4 className="font-bold text-lg mb-2">Ready to move in?</h4>
                 <p className="text-gray-400 text-sm mb-6">Schedule a tour today or apply online.</p>
                 <button 
                   className="px-6 py-3 rounded-lg font-bold transition hover:opacity-90"
                   style={{ backgroundColor: config.primaryColor }}
                 >
                   Schedule Tour
                 </button>
                 <p className="mt-8 text-xs text-gray-600">
                    &copy; {new Date().getFullYear()} {currentProperty.name} • Managed by PropStream
                 </p>
              </div>

              {/* === MOCK WEBSITE RENDER END === */}
           </div>
        </div>

      </div>
    </div>
  );
};