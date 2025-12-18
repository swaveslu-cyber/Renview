import React, { useState } from 'react';
import { Ticket, TicketStatus, Expense } from '../types';
import { 
  MapPin, 
  Calendar, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  DollarSign, 
  Camera, 
  UploadCloud,
  Phone,
  MessageSquare
} from 'lucide-react';
import { InvoiceModal } from './InvoiceModal';

interface ContractorDashboardProps {
  tickets: Ticket[];
  onUpdateStatus: (id: string, status: TicketStatus) => void;
  contractorName: string;
  onTicketClick?: (ticket: Ticket) => void;
  onInvoiceSubmit?: (expense: Expense) => void;
}

export const ContractorDashboard: React.FC<ContractorDashboardProps> = ({ 
  tickets, 
  onUpdateStatus, 
  contractorName,
  onTicketClick,
  onInvoiceSubmit
}) => {
  const [activeTab, setActiveTab] = useState<'active' | 'completed'>('active');
  const [selectedJobForInvoice, setSelectedJobForInvoice] = useState<Ticket | null>(null);

  // Filter tickets assigned to this contractor (mocking "CoolAir Pros" or "Sparky Electric" logic)
  const myTickets = tickets.filter(t => 
    t.assignedTo === 'CoolAir Pros' || t.status !== 'New'
  );

  const activeJobs = myTickets.filter(t => t.status !== 'Completed');
  const completedJobs = myTickets.filter(t => t.status === 'Completed');
  const displayedJobs = activeTab === 'active' ? activeJobs : completedJobs;

  const handleCompleteJob = (ticket: Ticket) => {
    // Instead of immediately completing, open invoice modal
    setSelectedJobForInvoice(ticket);
  };

  const handleInvoiceFinalized = (expense: Expense) => {
    if (onInvoiceSubmit) {
      onInvoiceSubmit(expense);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fadeIn">
      
      {/* Earnings Summary Card */}
      <div className="bg-gray-900 text-white rounded-2xl p-6 shadow-xl">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-gray-400 text-sm font-medium mb-1">Total Earnings (Oct)</p>
            <h3 className="text-3xl font-bold">$3,450.00</h3>
          </div>
          <div className="bg-white/10 p-2 rounded-lg">
            <DollarSign className="w-6 h-6 text-green-400" />
          </div>
        </div>
        <div className="mt-6 flex gap-4 text-sm">
          <div className="bg-white/10 px-3 py-1.5 rounded-lg">
            <span className="font-bold">{activeJobs.length}</span> Active Jobs
          </div>
          <div className="bg-white/10 px-3 py-1.5 rounded-lg">
            <span className="font-bold">{completedJobs.length}</span> Completed
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('active')}
          className={`flex-1 py-3 text-sm font-medium border-b-2 transition ${
            activeTab === 'active' 
              ? 'border-indigo-600 text-indigo-600' 
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Active Jobs
        </button>
        <button
          onClick={() => setActiveTab('completed')}
          className={`flex-1 py-3 text-sm font-medium border-b-2 transition ${
            activeTab === 'completed' 
              ? 'border-indigo-600 text-indigo-600' 
              : 'border-transparent text-gray-500 hover:text-gray-700'
          }`}
        >
          Completed History
        </button>
      </div>

      {/* Job List */}
      <div className="space-y-4">
        {displayedJobs.length > 0 ? (
          displayedJobs.map(job => (
            <JobCard 
              key={job.id} 
              job={job} 
              onUpdateStatus={onUpdateStatus}
              onClick={() => onTicketClick && onTicketClick(job)}
              onComplete={() => handleCompleteJob(job)}
            />
          ))
        ) : (
          <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
            <CheckCircle className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 font-medium">No jobs found in this category.</p>
          </div>
        )}
      </div>

      {/* Invoice Modal */}
      {selectedJobForInvoice && (
        <InvoiceModal 
          isOpen={true}
          onClose={() => setSelectedJobForInvoice(null)}
          ticket={selectedJobForInvoice}
          contractorName={contractorName}
          onSubmit={handleInvoiceFinalized}
        />
      )}

    </div>
  );
};

const JobCard: React.FC<{ 
  job: Ticket; 
  onUpdateStatus: (id: string, s: TicketStatus) => void; 
  onClick: () => void;
  onComplete: () => void;
}> = ({ job, onUpdateStatus, onClick, onComplete }) => {
  const [isUploading, setIsUploading] = useState(false);

  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition cursor-pointer"
    >
      
      {/* Header */}
      <div className="p-5 border-b border-gray-100 flex justify-between items-start">
        <div>
          <div className="flex items-center gap-2 mb-1">
             <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide ${
               job.priority === 'Emergency' ? 'bg-red-100 text-red-700' :
               job.priority === 'High' ? 'bg-orange-100 text-orange-700' :
               'bg-blue-100 text-blue-700'
             }`}>
               {job.priority}
             </span>
             <span className="text-xs text-gray-500 flex items-center gap-1">
               <Clock className="w-3 h-3" /> {new Date(job.createdAt).toLocaleDateString()}
             </span>
          </div>
          <h3 className="font-bold text-gray-900 text-lg">{job.title}</h3>
          <p className="text-gray-500 text-sm">{job.description}</p>
        </div>
        
        {/* Status Badge */}
        <div className={`px-3 py-1 rounded-full text-xs font-bold ${
           job.status === 'In Progress' ? 'bg-purple-100 text-purple-700' :
           job.status === 'Completed' ? 'bg-green-100 text-green-700' :
           'bg-yellow-100 text-yellow-700'
        }`}>
          {job.status}
        </div>
      </div>

      {/* Details Grid */}
      <div className="bg-gray-50/50 p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex items-start gap-3">
           <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
           <div>
             <span className="block text-xs font-bold text-gray-500 uppercase">Location</span>
             <p className="text-sm font-medium text-gray-800">Unit {job.unitId || 'N/A'}</p>
             <p className="text-xs text-gray-500">Sunset Heights, 1240 Sunset Blvd</p>
           </div>
        </div>
        <div className="flex items-start gap-3">
           <div className="w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 text-xs font-bold">
             {job.tenantName.charAt(0)}
           </div>
           <div>
             <span className="block text-xs font-bold text-gray-500 uppercase">Tenant</span>
             <p className="text-sm font-medium text-gray-800">{job.tenantName}</p>
             <div className="flex gap-2 mt-1">
               <button className="text-xs bg-white border border-gray-200 px-2 py-1 rounded flex items-center gap-1 hover:text-indigo-600" onClick={(e) => e.stopPropagation()}>
                 <Phone className="w-3 h-3" /> Call
               </button>
               <button className="text-xs bg-white border border-gray-200 px-2 py-1 rounded flex items-center gap-1 hover:text-indigo-600" onClick={(e) => e.stopPropagation()}>
                 <MessageSquare className="w-3 h-3" /> Message
               </button>
             </div>
           </div>
        </div>
      </div>

      {/* AI Context for Contractor */}
      {job.aiAnalysis && (
        <div className="mx-5 mb-5 p-3 bg-indigo-50 border border-indigo-100 rounded-lg text-sm">
           <p className="font-bold text-indigo-900 flex items-center gap-2 text-xs uppercase mb-1">
             <AlertTriangle className="w-3 h-3" /> AI Triage Note
           </p>
           <p className="text-indigo-800 text-xs leading-relaxed">
             {job.aiAnalysis.suggestedAction} (Est: {job.aiAnalysis.estimatedCost})
           </p>
        </div>
      )}

      {/* Actions */}
      <div className="p-5 pt-0 flex flex-col md:flex-row gap-3">
         {job.status !== 'Completed' && (
           <>
             {job.status === 'Assigned' && (
               <button 
                onClick={(e) => { e.stopPropagation(); onUpdateStatus(job.id, 'In Progress'); }}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-medium text-sm transition shadow-sm"
               >
                 Accept & Start Job
               </button>
             )}
             
             {job.status === 'In Progress' && (
               <div className="flex gap-3 w-full">
                  <button 
                    onClick={(e) => { e.stopPropagation(); setIsUploading(!isUploading); }}
                    className="flex-1 border border-gray-300 bg-white hover:bg-gray-50 text-gray-700 py-2 rounded-lg font-medium text-sm transition flex items-center justify-center gap-2"
                  >
                    {isUploading ? <UploadCloud className="w-4 h-4" /> : <Camera className="w-4 h-4" />}
                    {isUploading ? 'Upload Media' : 'Add Photo'}
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); onComplete(); }}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-medium text-sm transition shadow-sm flex items-center justify-center gap-2"
                  >
                    <CheckCircle className="w-4 h-4" />
                    Complete Job
                  </button>
               </div>
             )}
           </>
         )}

         {job.status === 'Completed' && (
           <div className="w-full bg-gray-50 py-2 text-center text-gray-500 text-sm font-medium rounded-lg border border-gray-100 flex items-center justify-center gap-2">
             <CheckCircle className="w-4 h-4 text-green-500" /> Job Completed • Invoice Submitted
           </div>
         )}
      </div>

    </div>
  );
};