
import React, { useState } from 'react';
import { Ticket, Asset, TicketStatus, Vendor } from '../types';
import { 
  X, 
  MapPin, 
  Clock, 
  Wrench, 
  AlertTriangle, 
  Send, 
  Calendar,
  MoreHorizontal,
  Paperclip,
  CheckCircle,
  Plus,
  ShieldCheck,
  Star,
  Search,
  Sparkles,
  Loader2
} from 'lucide-react';
import { recommendVendors, AIVendorRecommendation } from '../services/aiService';

interface TicketDetailProps {
  ticket: Ticket;
  asset?: Asset;
  vendors: Vendor[];
  currentUser: { name: string; role: string; avatar?: string };
  onClose: () => void;
  onUpdateStatus: (id: string, status: TicketStatus, scheduledDate?: string, proposedTimes?: string[]) => void;
  onAddComment: (ticketId: string, message: string) => void;
}

export const TicketDetail: React.FC<TicketDetailProps> = ({ 
  ticket, 
  asset, 
  vendors,
  currentUser, 
  onClose, 
  onUpdateStatus,
  onAddComment
}) => {
  const [newMessage, setNewMessage] = useState('');
  
  // Scheduling State
  const [isScheduling, setIsScheduling] = useState(false);
  const [newProposedTime, setNewProposedTime] = useState('');
  const [proposedTimes, setProposedTimes] = useState<string[]>(ticket.proposedTimes || []);
  
  // Assignment State
  const [isAssigning, setIsAssigning] = useState(false);
  const [assignSearch, setAssignSearch] = useState('');
  const [recommendations, setRecommendations] = useState<AIVendorRecommendation[]>([]);
  const [isRecommending, setIsRecommending] = useState(false);

  // Find currently assigned vendor object
  const assignedVendor = vendors.find(v => v.companyName === ticket.assignedTo);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    onAddComment(ticket.id, newMessage);
    setNewMessage('');
  };

  const handleAddProposedTime = () => {
    if (newProposedTime) {
       setProposedTimes([...proposedTimes, newProposedTime]);
       setNewProposedTime('');
    }
  };

  const handleSubmitProposals = () => {
     onUpdateStatus(ticket.id, ticket.status, undefined, proposedTimes);
     onAddComment(ticket.id, `Proposed ${proposedTimes.length} time slots for the visit.`);
     setIsScheduling(false);
  };

  const handleConfirmTime = (time: string) => {
     onUpdateStatus(ticket.id, 'In Progress', time, []); // Clear proposals, set scheduled date
     onAddComment(ticket.id, `Confirmed appointment for ${new Date(time).toLocaleString()}.`);
  };

  const handleAssignVendor = (vendor: Vendor) => {
     const isExpired = new Date(vendor.insuranceExpiry) < new Date();
     if (isExpired) {
       if (!confirm(`WARNING: ${vendor.companyName}'s insurance expired on ${vendor.insuranceExpiry}. Are you sure you want to assign them?`)) {
         return;
       }
     }
     
     onAddComment(ticket.id, `Assigned to ${vendor.companyName}`);
     onUpdateStatus(ticket.id, 'Assigned');
     setIsAssigning(false);
  };

  const handleGetRecommendations = async () => {
    setIsRecommending(true);
    const recs = await recommendVendors(ticket.title, ticket.description, vendors);
    setRecommendations(recs);
    setIsRecommending(false);
  };

  // Filter vendors for assignment
  const filteredVendors = vendors.filter(v => 
    v.companyName.toLowerCase().includes(assignSearch.toLowerCase()) || 
    v.specialty.toLowerCase().includes(assignSearch.toLowerCase())
  ).sort((a, b) => {
    // Priority 1: AI Recommendations
    const scoreA = recommendations.find(r => r.vendorId === a.id)?.score || 0;
    const scoreB = recommendations.find(r => r.vendorId === b.id)?.score || 0;
    if (scoreA !== scoreB) return scoreB - scoreA;

    // Priority 2: Specialty match
    if (a.specialty === ticket.category && b.specialty !== ticket.category) return -1;
    if (b.specialty === ticket.category && a.specialty !== ticket.category) return 1;
    
    // Priority 3: Rating
    return b.rating - a.rating;
  });

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity" onClick={onClose} />
      
      <div className="absolute inset-y-0 right-0 max-w-4xl w-full flex animate-slideInRight">
        
        {/* Main Content (Left Side) */}
        <div className="flex-1 bg-white flex flex-col border-r border-gray-200 overflow-hidden">
          
          {/* Header */}
          <div className="h-16 border-b border-gray-200 flex items-center justify-between px-6 bg-gray-50/50 shrink-0">
            <div className="flex items-center gap-3">
              <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wide ${
                  ticket.priority === 'Emergency' ? 'bg-red-100 text-red-700' :
                  ticket.priority === 'High' ? 'bg-orange-100 text-orange-700' :
                  ticket.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-blue-100 text-blue-700'
              }`}>
                {ticket.priority} Priority
              </span>
              <span className="text-gray-400 text-sm">#{ticket.id}</span>
            </div>
            <div className="flex items-center gap-2">
               <button 
                  onClick={onClose} 
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition"
               >
                 <X className="w-5 h-5" />
               </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{ticket.title}</h2>
            <div className="flex items-center gap-4 text-sm text-gray-500 mb-8">
               <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> Unit {ticket.unitId}</span>
               <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> Reported {new Date(ticket.createdAt).toLocaleDateString()}</span>
               <span className="flex items-center gap-1.5"><Wrench className="w-4 h-4" /> {ticket.category}</span>
            </div>

            <div className="grid grid-cols-1 gap-8">
              
              {/* Description */}
              <section>
                <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">Description</h3>
                <p className="text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-lg border border-gray-100">
                  {ticket.description}
                </p>
              </section>

              {/* Status & Assignment */}
              <section className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                 <div className="flex justify-between items-start mb-4">
                    <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Status & Assignment</h3>
                    {ticket.status === 'Completed' ? (
                       <span className="flex items-center gap-1 text-green-600 font-bold text-sm">
                         <CheckCircle className="w-4 h-4" /> Completed
                       </span>
                    ) : (
                      <select 
                        value={ticket.status}
                        onChange={(e) => onUpdateStatus(ticket.id, e.target.value as TicketStatus)}
                        className="text-sm border-gray-200 rounded-md py-1 px-2 font-medium text-gray-700 focus:ring-indigo-500"
                        disabled={currentUser.role === 'Tenant'}
                      >
                        <option value="New">New</option>
                        <option value="Assigned">Assigned</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>
                    )}
                 </div>
                 
                 <div className="grid grid-cols-2 gap-4">
                    {/* Tenant Info */}
                    <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                       <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold text-xs">
                         {ticket.tenantName.charAt(0)}
                       </div>
                       <div>
                         <p className="text-xs text-gray-500 font-medium">Tenant</p>
                         <p className="text-sm font-bold text-gray-900">{ticket.tenantName}</p>
                       </div>
                    </div>

                    {/* Contractor Info / Smart Assigner */}
                    <div className="relative">
                       {ticket.assignedTo ? (
                          // Assigned State
                          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg h-full border border-gray-100">
                             {assignedVendor ? (
                               <>
                                 <img src={assignedVendor.avatar} alt="Vendor" className="w-8 h-8 rounded-full" />
                                 <div className="flex-1">
                                    <p className="text-xs text-gray-500 font-medium flex justify-between">
                                      Contractor
                                      <span className="flex items-center gap-0.5 text-orange-500"><Star className="w-3 h-3 fill-orange-500" /> {assignedVendor.rating}</span>
                                    </p>
                                    <p className="text-sm font-bold text-gray-900 truncate">{ticket.assignedTo}</p>
                                 </div>
                               </>
                             ) : (
                               <>
                                 <div className="w-8 h-8 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center font-bold text-xs">
                                   {ticket.assignedTo.charAt(0)}
                                 </div>
                                 <div>
                                   <p className="text-xs text-gray-500 font-medium">Contractor</p>
                                   <p className="text-sm font-bold text-gray-900">{ticket.assignedTo}</p>
                                 </div>
                               </>
                             )}
                          </div>
                       ) : (
                          // Unassigned State - Trigger Dropdown
                          <div className="h-full">
                             {!isAssigning ? (
                               <button 
                                 onClick={() => setIsAssigning(true)}
                                 className="w-full h-full flex items-center justify-center gap-2 bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 border-dashed rounded-lg text-indigo-600 text-sm font-medium transition"
                                 disabled={currentUser.role !== 'Manager'}
                               >
                                 <Plus className="w-4 h-4" /> Assign Contractor
                               </button>
                             ) : (
                               // Smart Picker Dropdown
                               <div className="absolute top-0 left-0 w-full bg-white rounded-lg shadow-xl border border-gray-200 z-10 animate-fadeIn overflow-hidden flex flex-col max-h-[300px]">
                                  <div className="p-2 border-b border-gray-100 bg-gray-50 space-y-2">
                                     <div className="relative">
                                       <Search className="w-3 h-3 absolute left-2 top-1.5 text-gray-400" />
                                       <input 
                                         type="text" 
                                         autoFocus
                                         placeholder="Search vendors..." 
                                         className="w-full pl-7 pr-2 py-1 text-xs border border-gray-200 rounded outline-none"
                                         value={assignSearch}
                                         onChange={(e) => setAssignSearch(e.target.value)}
                                       />
                                     </div>
                                     <button 
                                       onClick={handleGetRecommendations}
                                       disabled={isRecommending || recommendations.length > 0}
                                       className="w-full text-xs font-bold bg-indigo-100 text-indigo-700 py-1.5 rounded flex items-center justify-center gap-1 hover:bg-indigo-200 disabled:opacity-50"
                                     >
                                       {isRecommending ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                                       {isRecommending ? 'Analyzing...' : 'AI Recommended'}
                                     </button>
                                  </div>
                                  <div className="overflow-y-auto flex-1">
                                     {filteredVendors.map(vendor => {
                                        const isExpired = new Date(vendor.insuranceExpiry) < new Date();
                                        const rec = recommendations.find(r => r.vendorId === vendor.id);
                                        
                                        return (
                                          <div 
                                            key={vendor.id} 
                                            onClick={() => handleAssignVendor(vendor)}
                                            className={`p-2 hover:bg-indigo-50 cursor-pointer border-b border-gray-50 last:border-0 ${rec && rec.score > 80 ? 'bg-indigo-50/30' : ''}`}
                                          >
                                            <div className="flex justify-between items-start">
                                               <div>
                                                  <p className="text-xs font-bold text-gray-800 flex items-center gap-1">
                                                    {vendor.companyName}
                                                    {rec && rec.score > 85 && (
                                                      <span className="text-[9px] bg-green-100 text-green-700 px-1 rounded flex items-center gap-0.5">
                                                        <Sparkles className="w-2 h-2" /> Match
                                                      </span>
                                                    )}
                                                  </p>
                                                  <p className="text-[10px] text-gray-500">{vendor.specialty} • {vendor.jobsCompleted} Jobs</p>
                                                  {rec && <p className="text-[9px] text-indigo-600 mt-0.5">{rec.reason}</p>}
                                               </div>
                                               <span className="flex items-center gap-0.5 text-[10px] font-bold text-orange-500">
                                                  {vendor.rating} <Star className="w-2.5 h-2.5 fill-orange-500" />
                                               </span>
                                            </div>
                                            
                                            {isExpired && (
                                              <div className="mt-1 flex items-center gap-1 text-[9px] text-red-600 bg-red-50 px-1 py-0.5 rounded w-fit">
                                                <AlertTriangle className="w-2.5 h-2.5" /> Insurance Expired
                                              </div>
                                            )}
                                          </div>
                                        );
                                     })}
                                     {filteredVendors.length === 0 && (
                                       <div className="p-4 text-center text-xs text-gray-400">No vendors found.</div>
                                     )}
                                  </div>
                                  <button onClick={() => setIsAssigning(false)} className="p-2 text-xs text-gray-500 hover:bg-gray-50 border-t border-gray-100">Cancel</button>
                               </div>
                             )}
                          </div>
                       )}
                    </div>
                 </div>

                 {/* Scheduling Widget */}
                 <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-between mb-3">
                       <div className="flex items-center gap-2 text-gray-600">
                         <Calendar className="w-4 h-4 text-indigo-500" />
                         <span className="text-sm font-medium">Scheduled Visit</span>
                       </div>
                       
                       {!ticket.scheduledDate && currentUser.role === 'Contractor' && !isScheduling && (
                         <button 
                           onClick={() => setIsScheduling(true)}
                           className="text-xs text-indigo-600 hover:text-indigo-800 font-bold bg-indigo-50 px-3 py-1.5 rounded hover:bg-indigo-100 transition"
                         >
                           + Propose Times
                         </button>
                       )}
                    </div>

                    {ticket.scheduledDate ? (
                       <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                          <div>
                            <p className="text-sm font-bold text-green-800">Appointment Confirmed</p>
                            <p className="text-xs text-green-700">
                              {new Date(ticket.scheduledDate).toLocaleString([], { weekday: 'long', month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit' })}
                            </p>
                          </div>
                       </div>
                    ) : (
                       <div className="space-y-3">
                          {ticket.proposedTimes && ticket.proposedTimes.length > 0 && (
                            <div className="space-y-2">
                               <p className="text-xs text-gray-500 font-medium">Please confirm a time that works:</p>
                               {ticket.proposedTimes.map((time, idx) => (
                                 <div key={idx} className="flex items-center justify-between bg-white border border-gray-200 p-2 rounded-lg">
                                    <span className="text-sm font-medium text-gray-700">
                                      {new Date(time).toLocaleString([], { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit' })}
                                    </span>
                                    {(currentUser.role === 'Tenant' || currentUser.role === 'Manager') ? (
                                      <button 
                                        onClick={() => handleConfirmTime(time)}
                                        className="text-xs bg-indigo-600 text-white px-3 py-1.5 rounded font-medium hover:bg-indigo-700"
                                      >
                                        Confirm
                                      </button>
                                    ) : (
                                      <span className="text-xs text-gray-400 italic">Pending approval</span>
                                    )}
                                 </div>
                               ))}
                            </div>
                          )}

                          {isScheduling && (
                            <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 animate-fadeIn">
                               <div className="flex gap-2 mb-2">
                                  <input 
                                    type="datetime-local" 
                                    className="flex-1 text-sm p-1.5 border rounded"
                                    value={newProposedTime}
                                    onChange={(e) => setNewProposedTime(e.target.value)}
                                  />
                                  <button 
                                    onClick={handleAddProposedTime}
                                    className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-3 rounded"
                                  >
                                    <Plus className="w-4 h-4" />
                                  </button>
                               </div>
                               
                               <div className="flex gap-2">
                                  <button 
                                    onClick={handleSubmitProposals}
                                    disabled={proposedTimes.length === 0}
                                    className="flex-1 bg-indigo-600 text-white text-xs font-bold py-2 rounded hover:bg-indigo-700 disabled:opacity-50"
                                  >
                                    Send Proposals
                                  </button>
                                  <button 
                                    onClick={() => { setIsScheduling(false); setProposedTimes([]); }}
                                    className="px-3 bg-white border border-gray-300 text-gray-600 text-xs font-bold py-2 rounded hover:bg-gray-50"
                                  >
                                    Cancel
                                  </button>
                               </div>
                            </div>
                          )}
                       </div>
                    )}
                 </div>
              </section>

              {/* Asset Context */}
              {asset && (
                 <section className="bg-gradient-to-br from-gray-900 to-gray-800 text-white rounded-xl p-5 shadow-lg">
                    <div className="flex items-start justify-between mb-4">
                       <div>
                         <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Related Asset</h3>
                         <p className="font-bold text-lg">{asset.name}</p>
                         <p className="text-xs text-gray-400 font-mono">{asset.serialNumber}</p>
                       </div>
                       <Wrench className="w-5 h-5 text-gray-400" />
                    </div>
                    <div className="flex gap-4 text-sm border-t border-gray-700 pt-3">
                       <div>
                         <span className="block text-xs text-gray-400">Install Date</span>
                         {new Date(asset.installDate).toLocaleDateString()}
                       </div>
                       <div>
                         <span className="block text-xs text-gray-400">Warranty</span>
                         <span className={new Date(asset.warrantyExpiry) < new Date() ? 'text-red-400' : 'text-green-400'}>
                            {new Date(asset.warrantyExpiry) < new Date() ? 'Expired' : 'Active'}
                         </span>
                       </div>
                    </div>
                 </section>
              )}

              {/* AI Analysis */}
              {ticket.aiAnalysis && (
                 <section className="bg-indigo-50 border border-indigo-100 rounded-xl p-5">
                    <h3 className="text-sm font-bold text-indigo-900 uppercase tracking-wider mb-2 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" /> AI Insight
                    </h3>
                    <p className="text-sm text-indigo-800 mb-2">
                       {ticket.aiAnalysis.suggestedAction}
                    </p>
                    <div className="flex items-center gap-2 text-xs font-medium text-indigo-600">
                       <span className="bg-white px-2 py-1 rounded border border-indigo-200">Est. Cost: {ticket.aiAnalysis.estimatedCost}</span>
                       <span className="bg-white px-2 py-1 rounded border border-indigo-200">Confidence: {(ticket.aiAnalysis.confidence * 100).toFixed(0)}%</span>
                    </div>
                 </section>
              )}

            </div>
          </div>
        </div>

        {/* Activity Feed (Right Side) */}
        <div className="w-[350px] bg-gray-50 flex flex-col border-l border-gray-200 overflow-hidden shrink-0">
          <div className="h-16 border-b border-gray-200 flex items-center justify-between px-4 bg-white shrink-0">
            <h3 className="font-bold text-gray-800">Activity</h3>
            <button className="text-gray-400 hover:text-gray-600">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-6">
             {/* Professional Timeline UI */}
             <div className="relative border-l-2 border-gray-200 ml-4 space-y-6">
               {ticket.activityLog?.map((activity, idx) => {
                 const isStatusChange = activity.type === 'status_change';
                 const isAssignment = activity.type === 'assignment';
                 
                 return (
                   <div key={activity.id} className="relative pl-6">
                     {/* Timeline Dot */}
                     <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-2 border-white shadow-sm flex items-center justify-center ${
                        isStatusChange ? 'bg-indigo-100 border-indigo-200' : 
                        isAssignment ? 'bg-orange-100 border-orange-200' :
                        'bg-blue-500 border-white'
                     }`}>
                        {isStatusChange && <div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div>}
                        {isAssignment && <div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div>}
                     </div>

                     {/* Header */}
                     <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-bold text-gray-700">{activity.userName}</span>
                        <span className="text-[10px] text-gray-400">{new Date(activity.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                     </div>

                     {/* Content Bubble */}
                     <div className={`text-sm rounded-lg p-3 ${
                        isStatusChange 
                          ? 'bg-gray-100 text-gray-600 text-xs border border-gray-200' 
                          : isAssignment
                          ? 'bg-orange-50 text-orange-800 text-xs border border-orange-100'
                          : 'bg-white border border-gray-200 shadow-sm text-gray-800'
                     }`}>
                        {activity.message}
                     </div>
                   </div>
                 );
               })}
             </div>
             
             {(!ticket.activityLog || ticket.activityLog.length === 0) && (
               <div className="text-center py-10 text-gray-400 text-sm">
                 No activity yet. Start the conversation.
               </div>
             )}
          </div>

          <div className="p-4 bg-white border-t border-gray-200 shrink-0">
             <form onSubmit={handleSendMessage} className="relative">
               <input 
                 type="text" 
                 value={newMessage}
                 onChange={(e) => setNewMessage(e.target.value)}
                 placeholder="Type a message..."
                 className="w-full border border-gray-300 rounded-lg pl-4 pr-12 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
               />
               <div className="absolute right-2 top-1.5 flex items-center gap-1">
                 <button type="button" className="p-1 text-gray-400 hover:text-gray-600 rounded hover:bg-gray-100">
                   <Paperclip className="w-4 h-4" />
                 </button>
                 <button type="submit" disabled={!newMessage.trim()} className="p-1 text-indigo-600 hover:text-indigo-700 disabled:opacity-50">
                   <Send className="w-4 h-4" />
                 </button>
               </div>
             </form>
          </div>
        </div>

      </div>
    </div>
  );
};
