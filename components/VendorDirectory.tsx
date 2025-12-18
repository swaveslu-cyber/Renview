import React, { useState } from 'react';
import { Vendor } from '../types';
import { 
  Search, 
  Filter, 
  Plus, 
  Star, 
  ShieldCheck, 
  AlertTriangle,
  MoreVertical,
  Phone,
  Mail,
  Briefcase
} from 'lucide-react';

interface VendorDirectoryProps {
  vendors: Vendor[];
}

export const VendorDirectory: React.FC<VendorDirectoryProps> = ({ vendors }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSpecialty, setFilterSpecialty] = useState('All');

  const filteredVendors = vendors.filter(v => {
    const matchesSearch = v.companyName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          v.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = filterSpecialty === 'All' || v.specialty === filterSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  const getComplianceStatus = (expiryDate: string) => {
    const expiry = new Date(expiryDate);
    const now = new Date();
    const monthsUntilExpiry = (expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24 * 30);

    if (expiry < now) return { status: 'Expired', color: 'text-red-600 bg-red-50', icon: AlertTriangle };
    if (monthsUntilExpiry < 2) return { status: 'Expiring Soon', color: 'text-orange-600 bg-orange-50', icon: AlertTriangle };
    return { status: 'Compliant', color: 'text-green-600 bg-green-50', icon: ShieldCheck };
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fadeIn h-full flex flex-col">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Vendor Directory</h2>
          <p className="text-gray-500">Manage contractors, track insurance, and view performance.</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-bold shadow-lg shadow-indigo-200 transition flex items-center gap-2">
          <Plus className="w-5 h-5" /> Add Vendor
        </button>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
          <p className="text-gray-500 text-xs font-medium uppercase">Active Vendors</p>
          <h3 className="text-2xl font-bold text-gray-800">{vendors.length}</h3>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm border-l-4 border-l-red-500">
           <p className="text-gray-500 text-xs font-medium uppercase">Insurance Expired</p>
           <h3 className="text-2xl font-bold text-red-600">
             {vendors.filter(v => new Date(v.insuranceExpiry) < new Date()).length}
           </h3>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm border-l-4 border-l-yellow-500">
           <p className="text-gray-500 text-xs font-medium uppercase">Expiring &lt; 60 Days</p>
           <h3 className="text-2xl font-bold text-yellow-600">
             {vendors.filter(v => {
                const days = (new Date(v.insuranceExpiry).getTime() - new Date().getTime()) / (1000 * 3600 * 24);
                return days > 0 && days < 60;
             }).length}
           </h3>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
           <p className="text-gray-500 text-xs font-medium uppercase">Avg Rating</p>
           <div className="flex items-center gap-2">
             <h3 className="text-2xl font-bold text-gray-800">4.7</h3>
             <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
           </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col min-h-[500px]">
        
        {/* Controls */}
        <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
           <div className="relative w-full sm:w-auto">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search by name or company..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 bg-gray-50 border-transparent rounded-lg text-sm focus:bg-white focus:ring-2 focus:ring-indigo-500 transition w-full sm:w-72"
              />
           </div>
           
           <div className="flex gap-2 w-full sm:w-auto">
             <select 
               value={filterSpecialty}
               onChange={(e) => setFilterSpecialty(e.target.value)}
               className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
             >
               <option value="All">All Specialties</option>
               <option value="Plumbing">Plumbing</option>
               <option value="Electrical">Electrical</option>
               <option value="HVAC">HVAC</option>
               <option value="General">General</option>
               <option value="Structural">Structural</option>
             </select>
             <button className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50">
               <Filter className="w-4 h-4" /> Filter
             </button>
           </div>
        </div>

        {/* List */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold">Vendor</th>
                <th className="px-6 py-4 font-semibold">Specialty</th>
                <th className="px-6 py-4 font-semibold">Compliance</th>
                <th className="px-6 py-4 font-semibold">Rating</th>
                <th className="px-6 py-4 font-semibold">Jobs Done</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredVendors.map(vendor => {
                const compliance = getComplianceStatus(vendor.insuranceExpiry);
                const ComplianceIcon = compliance.icon;

                return (
                  <tr key={vendor.id} className="hover:bg-gray-50 transition group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={vendor.avatar} alt={vendor.name} className="w-10 h-10 rounded-full border border-gray-200" />
                        <div>
                          <p className="font-bold text-gray-900">{vendor.companyName}</p>
                          <p className="text-xs text-gray-500">{vendor.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200">
                        <Briefcase className="w-3 h-3" /> {vendor.specialty}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                       <div className="flex flex-col items-start">
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wide mb-1 ${compliance.color}`}>
                            <ComplianceIcon className="w-3 h-3" /> {compliance.status}
                          </span>
                          <span className="text-[10px] text-gray-400">Exp: {new Date(vendor.insuranceExpiry).toLocaleDateString()}</span>
                       </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1">
                        <span className="font-bold text-gray-800">{vendor.rating}</span>
                        <div className="flex">
                           {[1,2,3,4,5].map(i => (
                             <Star key={i} className={`w-3 h-3 ${i <= Math.round(vendor.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
                           ))}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-600">
                       {vendor.jobsCompleted}
                    </td>
                    <td className="px-6 py-4 text-right">
                       <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition">
                          <button className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition" title="Email">
                            <Mail className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition" title="Call">
                            <Phone className="w-4 h-4" />
                          </button>
                          <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition">
                            <MoreVertical className="w-4 h-4" />
                          </button>
                       </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filteredVendors.length === 0 && (
             <div className="text-center py-12">
               <p className="text-gray-500">No vendors found matching your criteria.</p>
             </div>
          )}
        </div>
      </div>

    </div>
  );
};