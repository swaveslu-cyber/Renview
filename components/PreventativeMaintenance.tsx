import React, { useState } from 'react';
import { MaintenanceSchedule, Asset, Property, Vendor, Ticket } from '../types';
import { 
  Calendar, 
  CheckCircle, 
  AlertCircle, 
  Clock, 
  Play, 
  MoreHorizontal, 
  Plus,
  Wrench,
  Search,
  Filter
} from 'lucide-react';

interface PreventativeMaintenanceProps {
  schedules: MaintenanceSchedule[];
  assets: Asset[];
  properties: Property[];
  vendors: Vendor[];
  onCreateTicket: (ticket: Omit<Ticket, 'id' | 'createdAt'>) => void;
}

export const PreventativeMaintenance: React.FC<PreventativeMaintenanceProps> = ({ 
  schedules: initialSchedules, 
  assets, 
  properties, 
  vendors,
  onCreateTicket
}) => {
  const [schedules, setSchedules] = useState(initialSchedules);
  const [filterProperty, setFilterProperty] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSchedules = schedules.filter(s => {
    const matchesProperty = filterProperty === 'All' || s.propertyId === filterProperty;
    const matchesSearch = s.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesProperty && matchesSearch;
  });

  const getDueStatus = (nextDue: string) => {
    const dueDate = new Date(nextDue);
    const now = new Date();
    const diffDays = Math.ceil((dueDate.getTime() - now.getTime()) / (1000 * 3600 * 24));

    if (diffDays < 0) return { label: 'Overdue', color: 'text-red-600 bg-red-50', icon: AlertCircle };
    if (diffDays < 14) return { label: 'Due Soon', color: 'text-orange-600 bg-orange-50', icon: Clock };
    return { label: 'Scheduled', color: 'text-green-600 bg-green-50', icon: CheckCircle };
  };

  const handleTriggerMaintenance = (schedule: MaintenanceSchedule) => {
    // 1. Create Ticket
    const asset = assets.find(a => a.id === schedule.assetId);
    const property = properties.find(p => p.id === schedule.propertyId);
    
    onCreateTicket({
      title: `PPM: ${schedule.title}`,
      description: `Preventative maintenance generated from schedule. Task: ${schedule.title}. ${asset ? `Asset: ${asset.name}` : ''}`,
      propertyId: schedule.propertyId,
      unitId: 'Building',
      assetId: schedule.assetId,
      tenantName: 'Property Manager', // Internal
      status: 'Assigned',
      priority: schedule.priority,
      category: 'General', // Would likely map based on asset type
      assignedTo: vendors.find(v => v.id === schedule.assignedVendorId)?.companyName,
    });

    // 2. Update Schedule (Mock: Push next due date forward)
    const nextDate = new Date();
    if (schedule.frequency === 'Monthly') nextDate.setMonth(nextDate.getMonth() + 1);
    if (schedule.frequency === 'Quarterly') nextDate.setMonth(nextDate.getMonth() + 3);
    if (schedule.frequency === 'Annual') nextDate.setFullYear(nextDate.getFullYear() + 1);

    setSchedules(schedules.map(s => s.id === schedule.id ? { 
      ...s, 
      lastPerformed: new Date().toISOString(),
      nextDue: nextDate.toISOString(),
      status: 'Active'
    } : s));

    // Toast handled in parent if necessary, no alert here
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fadeIn h-full flex flex-col">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Preventative Maintenance</h2>
          <p className="text-gray-500">Scheduled inspections and asset upkeep.</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-bold shadow-lg shadow-indigo-200 transition flex items-center gap-2">
          <Plus className="w-5 h-5" /> New Schedule
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
         <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-lg"><Wrench className="w-6 h-6" /></div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase">Active Plans</p>
              <h3 className="text-2xl font-bold text-gray-800">{schedules.length}</h3>
            </div>
         </div>
         <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-green-50 text-green-600 rounded-lg"><CheckCircle className="w-6 h-6" /></div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase">Compliance</p>
              <h3 className="text-2xl font-bold text-gray-800">92%</h3>
            </div>
         </div>
         <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4 border-l-4 border-l-red-500">
            <div className="p-3 bg-red-50 text-red-600 rounded-lg"><AlertCircle className="w-6 h-6" /></div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase">Overdue</p>
              <h3 className="text-2xl font-bold text-red-600">
                {schedules.filter(s => new Date(s.nextDue) < new Date()).length}
              </h3>
            </div>
         </div>
      </div>

      {/* Main List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col min-h-[500px]">
        
        {/* Toolbar */}
        <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
           <div className="relative w-full sm:w-auto">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search schedules..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 bg-gray-50 border-transparent rounded-lg text-sm focus:bg-white focus:ring-2 focus:ring-indigo-500 transition w-full sm:w-72"
              />
           </div>
           
           <div className="flex gap-2 w-full sm:w-auto">
             <select 
               value={filterProperty}
               onChange={(e) => setFilterProperty(e.target.value)}
               className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
             >
               <option value="All">All Properties</option>
               {properties.map(p => (
                 <option key={p.id} value={p.id}>{p.name}</option>
               ))}
             </select>
             <button className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50">
               <Filter className="w-4 h-4" /> Filter
             </button>
           </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
           <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                  <th className="px-6 py-4 font-semibold">Task</th>
                  <th className="px-6 py-4 font-semibold">Property / Asset</th>
                  <th className="px-6 py-4 font-semibold">Frequency</th>
                  <th className="px-6 py-4 font-semibold">Next Due</th>
                  <th className="px-6 py-4 font-semibold">Assigned To</th>
                  <th className="px-6 py-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                 {filteredSchedules.map(schedule => {
                    const status = getDueStatus(schedule.nextDue);
                    const StatusIcon = status.icon;
                    const propertyName = properties.find(p => p.id === schedule.propertyId)?.name;
                    const assetName = assets.find(a => a.id === schedule.assetId)?.name;
                    const vendorName = vendors.find(v => v.id === schedule.assignedVendorId)?.companyName;

                    return (
                      <tr key={schedule.id} className="hover:bg-gray-50 transition group">
                         <td className="px-6 py-4">
                            <p className="font-bold text-gray-900">{schedule.title}</p>
                            <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${status.color} flex items-center gap-1 w-fit mt-1`}>
                               <StatusIcon className="w-3 h-3" /> {status.label}
                            </span>
                         </td>
                         <td className="px-6 py-4 text-sm">
                            <p className="text-gray-800">{propertyName}</p>
                            {assetName && <p className="text-xs text-gray-500 mt-0.5">{assetName}</p>}
                         </td>
                         <td className="px-6 py-4">
                            <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600 font-medium">
                              {schedule.frequency}
                            </span>
                         </td>
                         <td className="px-6 py-4 text-sm font-medium text-gray-700">
                            {new Date(schedule.nextDue).toLocaleDateString()}
                         </td>
                         <td className="px-6 py-4 text-sm text-gray-600">
                            {vendorName || 'Unassigned'}
                         </td>
                         <td className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                               <button 
                                 onClick={() => handleTriggerMaintenance(schedule)}
                                 className="text-xs bg-indigo-50 text-indigo-600 hover:bg-indigo-100 font-bold px-3 py-1.5 rounded transition flex items-center gap-1"
                                 title="Generate Ticket Now"
                               >
                                 <Play className="w-3 h-3" /> Run
                               </button>
                               <button className="p-1.5 text-gray-400 hover:text-gray-600 rounded hover:bg-gray-100">
                                 <MoreHorizontal className="w-4 h-4" />
                               </button>
                            </div>
                         </td>
                      </tr>
                    );
                 })}
              </tbody>
           </table>
           
           {filteredSchedules.length === 0 && (
             <div className="text-center py-12 text-gray-400">
               No schedules found.
             </div>
           )}
        </div>

      </div>
    </div>
  );
};