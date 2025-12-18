import React, { useState } from 'react';
import { Property, Listing, Lead } from '../types';
import { 
  Globe, 
  Eye, 
  MessageCircle, 
  Edit, 
  CheckCircle, 
  MapPin, 
  DollarSign, 
  Calendar, 
  Phone, 
  Mail,
  ArrowRight,
  LayoutGrid,
  List,
  Upload,
  BarChart2
} from 'lucide-react';

interface MarketingHubProps {
  properties: Property[];
  listings: Listing[];
  leads: Lead[];
}

export const MarketingHub: React.FC<MarketingHubProps> = ({ properties, listings: initialListings, leads: initialLeads }) => {
  const [activeTab, setActiveTab] = useState<'listings' | 'leads'>('listings');
  const [listings, setListings] = useState(initialListings);
  const [leads, setLeads] = useState(initialLeads);
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>('all');

  const filteredListings = listings.filter(l => selectedPropertyId === 'all' || l.propertyId === selectedPropertyId);
  const filteredLeads = leads.filter(l => selectedPropertyId === 'all' || l.propertyId === selectedPropertyId);

  const togglePublish = (id: string) => {
    setListings(listings.map(l => 
      l.id === id ? { ...l, status: l.status === 'Active' ? 'Off-Market' : 'Active' } : l
    ));
  };

  const moveLeadStatus = (leadId: string, newStatus: Lead['status']) => {
    setLeads(leads.map(l => l.id === leadId ? { ...l, status: newStatus } : l));
  };

  return (
    <div className="h-full flex flex-col animate-fadeIn">
      
      {/* Sub-Header / Toolbar */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
         <div className="flex bg-gray-100 p-1 rounded-lg">
            <button 
              onClick={() => setActiveTab('listings')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition flex items-center gap-2 ${
                activeTab === 'listings' ? 'bg-white shadow text-indigo-600' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <LayoutGrid className="w-4 h-4" /> Listings
            </button>
            <button 
              onClick={() => setActiveTab('leads')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition flex items-center gap-2 ${
                activeTab === 'leads' ? 'bg-white shadow text-indigo-600' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <List className="w-4 h-4" /> Leads CRM
            </button>
         </div>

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
         </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        
        {/* LISTINGS VIEW */}
        {activeTab === 'listings' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
             {filteredListings.map(listing => {
               const property = properties.find(p => p.id === listing.propertyId);
               return (
                 <div key={listing.id} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition group">
                    <div className="flex justify-between items-start mb-4">
                       <div className="flex items-center gap-3">
                          <img src={property?.image} alt={property?.name} className="w-16 h-16 rounded-lg object-cover" />
                          <div>
                             <h3 className="font-bold text-gray-800 text-lg">Unit {listing.unitId}</h3>
                             <p className="text-sm text-gray-500">{property?.name}</p>
                          </div>
                       </div>
                       <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${
                          listing.status === 'Active' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-gray-100 text-gray-500 border-gray-200'
                       }`}>
                          {listing.status}
                       </span>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-4 text-center">
                       <div className="bg-gray-50 p-2 rounded-lg">
                          <p className="text-xs text-gray-500 uppercase font-bold">Views</p>
                          <p className="text-lg font-bold text-gray-800">{listing.views}</p>
                       </div>
                       <div className="bg-gray-50 p-2 rounded-lg">
                          <p className="text-xs text-gray-500 uppercase font-bold">Inquiries</p>
                          <p className="text-lg font-bold text-gray-800">{listing.inquiries}</p>
                       </div>
                       <div className="bg-gray-50 p-2 rounded-lg">
                          <p className="text-xs text-gray-500 uppercase font-bold">DOM</p>
                          <p className="text-lg font-bold text-gray-800">{listing.daysOnMarket}</p>
                       </div>
                    </div>

                    <div className="flex justify-between items-center text-sm text-gray-600 mb-4 px-1">
                       <span className="flex items-center gap-1"><DollarSign className="w-4 h-4" /> ${listing.marketRent}/mo</span>
                       <span>{listing.bedrooms} Bed / {listing.bathrooms} Bath</span>
                       <span>{listing.sqFt} SqFt</span>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                       <div className="flex gap-2">
                          {listing.channels.map(c => (
                             <span key={c} className="text-[10px] bg-indigo-50 text-indigo-700 px-2 py-1 rounded font-medium border border-indigo-100">
                                {c}
                             </span>
                          ))}
                          {listing.channels.length === 0 && <span className="text-xs text-gray-400 italic">Not syndicated</span>}
                       </div>
                       
                       <div className="flex gap-2">
                          <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-lg transition" title="Edit Listing">
                             <Edit className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => togglePublish(listing.id)}
                            className={`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1 ${
                               listing.status === 'Active' 
                               ? 'bg-red-50 text-red-600 hover:bg-red-100' 
                               : 'bg-green-600 text-white hover:bg-green-700'
                            }`}
                          >
                             {listing.status === 'Active' ? 'Unpublish' : <><Globe className="w-3 h-3" /> Publish</>}
                          </button>
                       </div>
                    </div>
                 </div>
               );
             })}
             
             {/* Empty State / Add Listing */}
             <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center text-gray-400 hover:border-indigo-300 hover:bg-indigo-50 transition cursor-pointer min-h-[250px]">
                <Upload className="w-10 h-10 mb-3 text-gray-300" />
                <h4 className="font-bold text-gray-500">Create Listing</h4>
                <p className="text-sm">Market a vacant unit</p>
             </div>
          </div>
        )}

        {/* LEADS CRM VIEW */}
        {activeTab === 'leads' && (
           <div className="flex gap-6 overflow-x-auto pb-4 h-full">
              {['New', 'Contacted', 'Tour Scheduled', 'Application Invited'].map(status => {
                 const statusLeads = filteredLeads.filter(l => l.status === status);
                 return (
                    <div key={status} className="min-w-[300px] flex-1 flex flex-col h-full">
                       <div className="flex items-center justify-between mb-3 px-1">
                          <h4 className="font-bold text-gray-700 text-sm flex items-center gap-2">
                             <span className={`w-2 h-2 rounded-full ${
                                status === 'New' ? 'bg-blue-500' :
                                status === 'Contacted' ? 'bg-yellow-500' :
                                status === 'Tour Scheduled' ? 'bg-purple-500' : 'bg-green-500'
                             }`}></span>
                             {status}
                          </h4>
                          <span className="text-xs bg-gray-100 px-2 py-0.5 rounded-full text-gray-500 font-bold">{statusLeads.length}</span>
                       </div>
                       
                       <div className="flex-1 bg-gray-100/50 rounded-xl p-3 border border-gray-100 space-y-3 overflow-y-auto">
                          {statusLeads.map(lead => {
                             const property = properties.find(p => p.id === lead.propertyId);
                             return (
                                <div key={lead.id} className="bg-white p-3 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition cursor-pointer group">
                                   <div className="flex justify-between items-start mb-2">
                                      <h5 className="font-bold text-gray-800">{lead.name}</h5>
                                      <span className="text-[10px] bg-indigo-50 text-indigo-600 px-1.5 py-0.5 rounded border border-indigo-100">
                                         {lead.source}
                                      </span>
                                   </div>
                                   <p className="text-xs text-gray-500 mb-2">{property?.name} • Unit {lead.interestedUnitId}</p>
                                   
                                   {lead.tourDate && (
                                      <div className="text-xs bg-purple-50 text-purple-700 p-1.5 rounded flex items-center gap-1 mb-2 font-medium">
                                         <Calendar className="w-3 h-3" /> {new Date(lead.tourDate).toLocaleString()}
                                      </div>
                                   )}

                                   <div className="flex justify-between items-center pt-2 border-t border-gray-50 mt-2">
                                      <div className="flex gap-2">
                                         <button className="text-gray-400 hover:text-indigo-600 transition" title="Call">
                                            <Phone className="w-3 h-3" />
                                         </button>
                                         <button className="text-gray-400 hover:text-indigo-600 transition" title="Email">
                                            <Mail className="w-3 h-3" />
                                         </button>
                                      </div>
                                      <button className="text-[10px] text-indigo-600 font-bold hover:underline flex items-center gap-1">
                                         Next <ArrowRight className="w-2.5 h-2.5" />
                                      </button>
                                   </div>
                                </div>
                             );
                          })}
                          {statusLeads.length === 0 && (
                             <div className="h-20 flex items-center justify-center text-xs text-gray-400 border-2 border-dashed border-gray-200 rounded-lg">
                                Drop here
                             </div>
                          )}
                       </div>
                    </div>
                 );
              })}
           </div>
        )}

      </div>
    </div>
  );
};