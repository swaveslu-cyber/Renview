import React, { useState } from 'react';
import { Package, AmenityBooking, Property, KeySet, KeyLog, Visitor } from '../types';
import { 
  Package as PackageIcon, 
  Calendar, 
  Search, 
  Plus, 
  CheckCircle, 
  Clock, 
  User, 
  MapPin,
  Truck,
  Box,
  Hash,
  Send,
  Key as KeyIcon,
  AlertCircle,
  LogOut,
  RotateCcw,
  Users
} from 'lucide-react';

interface ConciergeProps {
  packages: Package[];
  bookings: AmenityBooking[];
  properties: Property[];
  keySets: KeySet[];
  keyLogs: KeyLog[];
  visitors: Visitor[];
}

export const Concierge: React.FC<ConciergeProps> = ({ 
  packages: initialPackages, 
  bookings, 
  properties,
  keySets,
  keyLogs: initialKeyLogs,
  visitors: initialVisitors
}) => {
  const [activeTab, setActiveTab] = useState<'packages' | 'amenities' | 'keys' | 'visitors'>('packages');
  const [packages, setPackages] = useState<Package[]>(initialPackages);
  
  // Package Form State
  const [carrier, setCarrier] = useState<Package['carrier']>('Amazon');
  const [recipient, setRecipient] = useState('');
  const [unit, setUnit] = useState('');
  const [selectedProp, setSelectedProp] = useState(properties[0]?.id || '');

  // Key Management State
  const [keys, setKeys] = useState<KeySet[]>(keySets);
  const [keyLogs, setKeyLogs] = useState<KeyLog[]>(initialKeyLogs);
  const [checkingOutKeyId, setCheckingOutKeyId] = useState<string | null>(null);
  const [checkoutName, setCheckoutName] = useState('');
  const [returnTime, setReturnTime] = useState('');

  // Visitor State
  const [visitors, setVisitors] = useState<Visitor[]>(initialVisitors);

  const pendingPackages = packages.filter(p => p.status === 'Pending Pickup');
  const pickedUpPackages = packages.filter(p => p.status === 'Picked Up');

  const handleLogPackage = (e: React.FormEvent) => {
    e.preventDefault();
    const newPackage: Package = {
      id: Math.random().toString(36).substr(2, 9),
      carrier,
      recipientName: recipient,
      unitId: unit,
      propertyId: selectedProp,
      arrivalDate: new Date().toISOString(),
      status: 'Pending Pickup',
      pickupCode: Math.floor(1000 + Math.random() * 9000).toString()
    };
    setPackages([newPackage, ...packages]);
    // Reset
    setRecipient('');
    setUnit('');
  };

  const markPickedUp = (pkgId: string) => {
    setPackages(packages.map(p => p.id === pkgId ? { ...p, status: 'Picked Up' } : p));
  };

  const handleCheckoutKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkingOutKeyId) return;

    const newLog: KeyLog = {
      id: Math.random().toString(36).substr(2, 9),
      keyId: checkingOutKeyId,
      holderName: checkoutName,
      checkoutDate: new Date().toISOString(),
      expectedReturn: new Date(returnTime).toISOString(),
      status: 'Active'
    };

    setKeyLogs([newLog, ...keyLogs]);
    setKeys(keys.map(k => k.id === checkingOutKeyId ? { ...k, status: 'Out', lastHolder: checkoutName, lastCheckedOut: new Date().toISOString() } : k));
    
    // Reset
    setCheckingOutKeyId(null);
    setCheckoutName('');
    setReturnTime('');
  };

  const handleReturnKey = (keyId: string) => {
    // Update Log
    setKeyLogs(keyLogs.map(l => l.keyId === keyId && l.status !== 'Returned' ? { ...l, status: 'Returned', actualReturn: new Date().toISOString() } : l));
    // Update Key
    setKeys(keys.map(k => k.id === keyId ? { ...k, status: 'In' } : k));
  };

  const checkInVisitor = (id: string) => {
    setVisitors(visitors.map(v => v.id === id ? { ...v, status: 'Checked In', checkInTime: new Date().toISOString() } : v));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fadeIn h-full flex flex-col">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Concierge Desk</h2>
          <p className="text-gray-500">Manage front desk operations, deliveries, and amenities.</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col min-h-[600px] overflow-hidden">
        
        {/* Tabs */}
        <div className="flex border-b border-gray-100 overflow-x-auto">
           <button
             onClick={() => setActiveTab('packages')}
             className={`flex-1 py-4 text-sm font-bold flex items-center justify-center gap-2 border-b-2 transition whitespace-nowrap px-4 ${
               activeTab === 'packages' ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50' : 'border-transparent text-gray-500 hover:text-gray-700'
             }`}
           >
             <Box className="w-5 h-5" /> Packages & Deliveries
           </button>
           <button
             onClick={() => setActiveTab('visitors')}
             className={`flex-1 py-4 text-sm font-bold flex items-center justify-center gap-2 border-b-2 transition whitespace-nowrap px-4 ${
               activeTab === 'visitors' ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50' : 'border-transparent text-gray-500 hover:text-gray-700'
             }`}
           >
             <Users className="w-5 h-5" /> Visitor Log
           </button>
           <button
             onClick={() => setActiveTab('keys')}
             className={`flex-1 py-4 text-sm font-bold flex items-center justify-center gap-2 border-b-2 transition whitespace-nowrap px-4 ${
               activeTab === 'keys' ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50' : 'border-transparent text-gray-500 hover:text-gray-700'
             }`}
           >
             <KeyIcon className="w-5 h-5" /> Key Control
           </button>
           <button
             onClick={() => setActiveTab('amenities')}
             className={`flex-1 py-4 text-sm font-bold flex items-center justify-center gap-2 border-b-2 transition whitespace-nowrap px-4 ${
               activeTab === 'amenities' ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50' : 'border-transparent text-gray-500 hover:text-gray-700'
             }`}
           >
             <Calendar className="w-5 h-5" /> Amenity Bookings
           </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          
          {activeTab === 'packages' && (
            <div className="flex flex-col lg:flex-row gap-8">
              
              {/* Log Package Form */}
              <div className="w-full lg:w-1/3 space-y-6">
                <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-5">
                   <h3 className="font-bold text-indigo-900 mb-4 flex items-center gap-2">
                     <Plus className="w-5 h-5" /> Log New Delivery
                   </h3>
                   <form onSubmit={handleLogPackage} className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-indigo-800 uppercase mb-1">Carrier</label>
                        <div className="grid grid-cols-3 gap-2">
                           {['Amazon', 'UPS', 'FedEx', 'USPS', 'Other'].map(c => (
                             <button
                               key={c}
                               type="button"
                               onClick={() => setCarrier(c as any)}
                               className={`py-2 text-xs font-bold rounded border transition ${
                                 carrier === c ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white border-indigo-200 text-indigo-600 hover:bg-indigo-100'
                               }`}
                             >
                               {c}
                             </button>
                           ))}
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-xs font-bold text-indigo-800 uppercase mb-1">Property</label>
                        <select 
                          value={selectedProp}
                          onChange={(e) => setSelectedProp(e.target.value)}
                          className="w-full text-sm border-indigo-200 rounded-lg p-2.5"
                        >
                          {properties.map(p => (
                            <option key={p.id} value={p.id}>{p.name}</option>
                          ))}
                        </select>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                         <div>
                            <label className="block text-xs font-bold text-indigo-800 uppercase mb-1">Unit #</label>
                            <input 
                              type="text"
                              value={unit}
                              onChange={(e) => setUnit(e.target.value)}
                              className="w-full text-sm border-indigo-200 rounded-lg p-2.5"
                              placeholder="402"
                              required
                            />
                         </div>
                         <div>
                            <label className="block text-xs font-bold text-indigo-800 uppercase mb-1">Recipient</label>
                            <input 
                              type="text"
                              value={recipient}
                              onChange={(e) => setRecipient(e.target.value)}
                              className="w-full text-sm border-indigo-200 rounded-lg p-2.5"
                              placeholder="Name"
                              required
                            />
                         </div>
                      </div>

                      <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-bold shadow-sm flex items-center justify-center gap-2">
                         <CheckCircle className="w-4 h-4" /> Log & Notify Tenant
                      </button>
                   </form>
                </div>
              </div>

              {/* Package List */}
              <div className="flex-1 space-y-6">
                 
                 {/* Pending Section */}
                 <div>
                    <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                      <Clock className="w-5 h-5 text-orange-500" /> Pending Pickup ({pendingPackages.length})
                    </h3>
                    <div className="space-y-3">
                       {pendingPackages.length > 0 ? (
                         pendingPackages.map(pkg => (
                           <div key={pkg.id} className="bg-white border border-gray-200 rounded-xl p-4 flex justify-between items-center shadow-sm hover:shadow-md transition">
                              <div className="flex items-center gap-4">
                                 <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-xs ${
                                    pkg.carrier === 'Amazon' ? 'bg-slate-800' :
                                    pkg.carrier === 'UPS' ? 'bg-yellow-700' :
                                    pkg.carrier === 'FedEx' ? 'bg-purple-600' : 'bg-blue-600'
                                 }`}>
                                    {pkg.carrier}
                                 </div>
                                 <div>
                                    <p className="font-bold text-gray-800">{pkg.recipientName}</p>
                                    <p className="text-xs text-gray-500 flex items-center gap-1">
                                      <MapPin className="w-3 h-3" /> Unit {pkg.unitId} • {new Date(pkg.arrivalDate).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                    </p>
                                 </div>
                              </div>
                              <div className="text-right">
                                 <div className="bg-gray-100 px-3 py-1 rounded-lg mb-2">
                                    <span className="text-[10px] text-gray-500 uppercase font-bold mr-2">Code</span>
                                    <span className="text-lg font-mono font-bold text-gray-800 tracking-widest">{pkg.pickupCode}</span>
                                 </div>
                                 <button 
                                   onClick={() => markPickedUp(pkg.id)}
                                   className="text-xs font-bold text-indigo-600 hover:underline"
                                 >
                                   Mark as Picked Up
                                 </button>
                              </div>
                           </div>
                         ))
                       ) : (
                         <div className="text-center py-8 bg-gray-50 rounded-xl border border-dashed border-gray-200 text-gray-400">
                            No packages waiting.
                         </div>
                       )}
                    </div>
                 </div>

                 {/* History Section */}
                 <div>
                    <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2 opacity-70">
                      <CheckCircle className="w-5 h-5 text-green-500" /> Picked Up Today
                    </h3>
                    <div className="space-y-2 opacity-70">
                       {pickedUpPackages.map(pkg => (
                         <div key={pkg.id} className="bg-gray-50 border border-gray-100 rounded-lg p-3 flex justify-between items-center">
                            <span className="text-sm font-medium text-gray-700">{pkg.recipientName} (Unit {pkg.unitId})</span>
                            <span className="text-xs text-gray-500">{pkg.carrier} • Code: {pkg.pickupCode}</span>
                         </div>
                       ))}
                    </div>
                 </div>

              </div>

            </div>
          )}

          {activeTab === 'visitors' && (
            <div className="flex flex-col gap-6">
               <div className="flex justify-between items-center bg-gray-50 p-4 rounded-xl border border-gray-100">
                  <div className="flex gap-4">
                     <div className="flex items-center gap-2 text-sm font-bold text-gray-700">
                        Total Today: {visitors.length}
                     </div>
                     <div className="flex items-center gap-2 text-sm text-green-600">
                        Checked In: {visitors.filter(v => v.status === 'Checked In').length}
                     </div>
                  </div>
                  <div className="relative">
                     <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                     <input 
                       type="text" 
                       placeholder="Search visitors..." 
                       className="pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg bg-white"
                     />
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {visitors.map(visitor => (
                    <div key={visitor.id} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex justify-between items-center hover:shadow-md transition">
                       <div>
                          <div className="flex items-center gap-2 mb-1">
                             <h4 className="font-bold text-gray-800 text-lg">{visitor.guestName}</h4>
                             <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                                visitor.type === 'Delivery' ? 'bg-blue-100 text-blue-700' :
                                visitor.type === 'Service' ? 'bg-orange-100 text-orange-700' : 'bg-purple-100 text-purple-700'
                             }`}>
                                {visitor.type}
                             </span>
                          </div>
                          <p className="text-sm text-gray-600 flex items-center gap-1">
                             visiting <span className="font-bold">{visitor.hostName}</span> (Unit {visitor.unitId})
                          </p>
                          <p className="text-xs text-gray-400 mt-2">
                             Valid: {new Date(visitor.validFrom).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} - {new Date(visitor.validUntil).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                          </p>
                       </div>
                       
                       <div className="text-right flex flex-col items-end gap-2">
                          <div className="bg-gray-100 px-3 py-1 rounded-lg text-center w-24">
                             <span className="block text-[10px] text-gray-500 font-bold uppercase">Access Code</span>
                             <span className="block font-mono font-bold text-lg tracking-widest">{visitor.accessCode}</span>
                          </div>
                          {visitor.status === 'Scheduled' ? (
                             <button 
                               onClick={() => checkInVisitor(visitor.id)}
                               className="bg-green-600 hover:bg-green-700 text-white px-4 py-1.5 rounded-lg text-xs font-bold transition w-24"
                             >
                               Check In
                             </button>
                          ) : (
                             <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded w-24 text-center">
                                Checked In
                             </span>
                          )}
                       </div>
                    </div>
                  ))}
                  {visitors.length === 0 && (
                     <div className="col-span-2 text-center py-12 text-gray-400 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                        No visitors scheduled for today.
                     </div>
                  )}
               </div>
            </div>
          )}

          {activeTab === 'keys' && (
            <div className="flex flex-col lg:flex-row gap-8">
               
               {/* Key List */}
               <div className="flex-1 space-y-6">
                  <div className="flex items-center justify-between">
                     <h3 className="font-bold text-gray-800 flex items-center gap-2">
                       <KeyIcon className="w-5 h-5 text-indigo-600" /> Key Inventory
                     </h3>
                     <select 
                       className="text-sm border border-gray-200 rounded-lg p-2 bg-white"
                       onChange={(e) => setSelectedProp(e.target.value)}
                       value={selectedProp}
                     >
                       <option value="">All Properties</option>
                       {properties.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                     </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     {keys.filter(k => !selectedProp || k.propertyId === selectedProp).map(key => (
                       <div key={key.id} className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col shadow-sm">
                          <div className="flex justify-between items-start mb-2">
                             <div>
                               <h4 className="font-bold text-gray-800">Unit {key.unitId} - {key.name}</h4>
                               <p className="text-xs text-gray-500">{properties.find(p => p.id === key.propertyId)?.name}</p>
                             </div>
                             <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                                key.status === 'In' ? 'bg-green-100 text-green-700' :
                                key.status === 'Out' ? 'bg-yellow-100 text-yellow-700' :
                                'bg-red-100 text-red-700'
                             }`}>
                               {key.status}
                             </span>
                          </div>

                          {key.status === 'Out' && (
                             <div className="bg-yellow-50 p-2 rounded border border-yellow-100 text-xs text-yellow-800 mb-3">
                               <p><strong>Holder:</strong> {key.lastHolder}</p>
                               <p><strong>Out Since:</strong> {new Date(key.lastCheckedOut!).toLocaleDateString()} {new Date(key.lastCheckedOut!).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                             </div>
                          )}

                          <div className="mt-auto pt-3 border-t border-gray-100 flex gap-2">
                             {key.status === 'In' ? (
                               <button 
                                 onClick={() => setCheckingOutKeyId(key.id)}
                                 className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2 rounded transition flex items-center justify-center gap-1"
                               >
                                 <LogOut className="w-3 h-3" /> Check Out
                               </button>
                             ) : (
                               <button 
                                 onClick={() => handleReturnKey(key.id)}
                                 className="flex-1 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 text-xs font-bold py-2 rounded transition flex items-center justify-center gap-1"
                               >
                                 <RotateCcw className="w-3 h-3" /> Return Key
                               </button>
                             )}
                          </div>
                       </div>
                     ))}
                  </div>
               </div>

               {/* Activity Log / Checkout Form */}
               <div className="w-full lg:w-1/3 space-y-6">
                  {checkingOutKeyId ? (
                     <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-5 animate-slideInRight">
                        <div className="flex justify-between items-center mb-4">
                           <h3 className="font-bold text-indigo-900">Check Out Key</h3>
                           <button onClick={() => setCheckingOutKeyId(null)} className="text-indigo-400 hover:text-indigo-600"><CheckCircle className="w-5 h-5" /></button>
                        </div>
                        <form onSubmit={handleCheckoutKey} className="space-y-4">
                           <div>
                             <label className="block text-xs font-bold text-indigo-800 uppercase mb-1">Holder Name</label>
                             <input 
                               type="text" 
                               value={checkoutName}
                               onChange={(e) => setCheckoutName(e.target.value)}
                               className="w-full text-sm border-indigo-200 rounded-lg p-2.5"
                               placeholder="e.g., John (Plumber)"
                               required
                             />
                           </div>
                           <div>
                             <label className="block text-xs font-bold text-indigo-800 uppercase mb-1">Expected Return</label>
                             <input 
                               type="datetime-local" 
                               value={returnTime}
                               onChange={(e) => setReturnTime(e.target.value)}
                               className="w-full text-sm border-indigo-200 rounded-lg p-2.5"
                               required
                             />
                           </div>
                           <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-bold shadow-sm">
                              Confirm Check Out
                           </button>
                        </form>
                     </div>
                  ) : (
                     <div className="bg-gray-50 border border-gray-100 rounded-xl p-5 overflow-hidden">
                        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                          <Clock className="w-4 h-4 text-gray-500" /> Recent Activity
                        </h3>
                        <div className="space-y-3">
                           {keyLogs.slice(0, 5).map(log => {
                              const key = keys.find(k => k.id === log.keyId);
                              return (
                                <div key={log.id} className="text-xs border-b border-gray-200 pb-2 last:border-0">
                                   <div className="flex justify-between font-bold text-gray-700">
                                      <span>Unit {key?.unitId} ({key?.name})</span>
                                      <span className={log.status === 'Overdue' ? 'text-red-600' : 'text-gray-500'}>{log.status}</span>
                                   </div>
                                   <p className="text-gray-500">{log.holderName}</p>
                                   <p className="text-gray-400">{new Date(log.checkoutDate).toLocaleDateString()}</p>
                                </div>
                              );
                           })}
                        </div>
                     </div>
                  )}
               </div>

            </div>
          )}

          {activeTab === 'amenities' && (
            <div className="space-y-6">
               <div className="flex justify-between items-center bg-gray-50 p-4 rounded-xl border border-gray-100">
                  <div className="flex gap-4">
                     <div className="flex items-center gap-2 text-sm text-gray-600">
                        <span className="w-3 h-3 rounded-full bg-blue-500"></span> Freight Elevator
                     </div>
                     <div className="flex items-center gap-2 text-sm text-gray-600">
                        <span className="w-3 h-3 rounded-full bg-purple-500"></span> Clubhouse
                     </div>
                     <div className="flex items-center gap-2 text-sm text-gray-600">
                        <span className="w-3 h-3 rounded-full bg-orange-500"></span> BBQ Pit
                     </div>
                  </div>
                  <button className="text-xs bg-white border border-gray-200 px-3 py-1.5 rounded-lg font-bold hover:bg-gray-100">
                     Block Out Time
                  </button>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {bookings.map(booking => (
                    <div key={booking.id} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition">
                       <div className="flex justify-between items-start mb-4">
                          <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wide text-white ${
                             booking.amenity === 'Freight Elevator' ? 'bg-blue-500' :
                             booking.amenity === 'Clubhouse' ? 'bg-purple-500' : 'bg-orange-500'
                          }`}>
                             {booking.amenity}
                          </span>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                             booking.status === 'Confirmed' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-yellow-50 text-yellow-700 border-yellow-200'
                          }`}>
                             {booking.status}
                          </span>
                       </div>

                       <h4 className="font-bold text-gray-800 text-lg mb-1">{booking.tenantName}</h4>
                       <p className="text-sm text-gray-500 mb-4">Unit {booking.unitId}</p>

                       <div className="space-y-2 pt-4 border-t border-gray-100">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                             <Calendar className="w-4 h-4 text-gray-400" />
                             {new Date(booking.date).toLocaleDateString(undefined, {weekday: 'short', month: 'short', day: 'numeric'})}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                             <Clock className="w-4 h-4 text-gray-400" />
                             {booking.startTime} - {booking.endTime}
                          </div>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};