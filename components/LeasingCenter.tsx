import React, { useState } from 'react';
import { Property, Applicant, RenewalOffer } from '../types';
import { 
  Users, 
  UserPlus, 
  Mail, 
  CheckCircle, 
  Clock, 
  FileSignature, 
  Building,
  Send,
  MoreHorizontal,
  ClipboardList,
  RefreshCcw,
  TrendingUp,
  AlertCircle,
  PaintBucket,
  Sparkles,
  Loader2,
  X
} from 'lucide-react';
import { TurnoverBoard } from './TurnoverBoard';
import { MarketingHub } from './MarketingHub';
import { ScreeningReport } from './ScreeningReport';
import { MOCK_TURNOVERS, MOCK_LISTINGS, MOCK_LEADS, MOCK_SCREENINGS } from '../constants';
import { generateLeaseAgreement } from '../services/aiService';

interface LeasingCenterProps {
  properties: Property[];
  applicants: Applicant[];
  renewalOffers?: RenewalOffer[];
  onInviteTenant?: (propertyId: string, unitId: string) => void;
  onStartInspection?: (propertyId: string, unitId: string) => void;
  onStartRenewal?: (tenantName: string, currentRent: number, propertyId: string, unitId: string) => void;
}

export const LeasingCenter: React.FC<LeasingCenterProps> = ({ 
  properties, 
  applicants, 
  renewalOffers = [],
  onInviteTenant,
  onStartInspection,
  onStartRenewal
}) => {
  const [activeTab, setActiveTab] = useState<'occupancy' | 'marketing' | 'applicants' | 'turnover' | 'retention'>('occupancy');
  // Safe initialization
  const [selectedProperty, setSelectedProperty] = useState<string>(properties.length > 0 ? properties[0].id : '');
  const [selectedApplicant, setSelectedApplicant] = useState<Applicant | null>(null);
  
  // Lease Generation State
  const [isLeaseModalOpen, setIsLeaseModalOpen] = useState(false);
  const [leaseApplicant, setLeaseApplicant] = useState<Applicant | null>(null);
  const [leaseContent, setLeaseContent] = useState('');
  const [isGeneratingLease, setIsGeneratingLease] = useState(false);

  const currentProperty = properties.find(p => p.id === selectedProperty);
  
  // Calculate stats
  const totalUnits = properties.reduce((acc, p) => acc + p.units, 0);
  const totalOccupied = Math.round(totalUnits * 0.92); // Mock
  const totalVacant = totalUnits - totalOccupied;
  const pendingApps = applicants.filter(a => a.status === 'Screening').length;
  
  // Mock logic to identify expiring leases (simulated data)
  const expiringLeases = [
    { id: 'l1', unit: '104', tenant: 'Emily Chen', expiry: '2023-12-31', rent: 1500, propertyId: 'p3' },
    { id: 'l2', unit: '402', tenant: 'Sarah Jenkins', expiry: '2024-01-15', rent: 2450, propertyId: 'p1' },
    { id: 'l3', unit: '201', tenant: 'Mike Ross', expiry: '2024-02-01', rent: 1800, propertyId: 'p2' }
  ];

  const openLeaseGenerator = (applicant: Applicant) => {
    setLeaseApplicant(applicant);
    setLeaseContent('');
    setIsLeaseModalOpen(true);
  };

  const handleGenerateLease = async () => {
    if (!leaseApplicant) return;
    setIsGeneratingLease(true);
    const prop = properties.find(p => p.id === leaseApplicant.propertyId);
    const lease = await generateLeaseAgreement(
      leaseApplicant.name, 
      prop?.name || 'Property', 
      leaseApplicant.unitId, 
      leaseApplicant.monthlyIncome ? Math.round(leaseApplicant.monthlyIncome / 3) : 2000 // Mock rent calculation
    );
    setLeaseContent(lease);
    setIsGeneratingLease(false);
  };

  const handleSendLease = () => {
    // In a real app, this would trigger an API call.
    // For now, the parent App.tsx handles toast notifications if this was passed up,
    // but since this is local UI logic, we just close the modal.
    setIsLeaseModalOpen(false);
    setLeaseApplicant(null);
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-6xl mx-auto h-full flex flex-col">
      
      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 shrink-0">
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
          <p className="text-gray-500 text-xs font-medium uppercase">Portfolio Occupancy</p>
          <div className="flex items-end gap-2">
            <h3 className="text-2xl font-bold text-gray-800">92%</h3>
            <span className="text-sm text-green-600 font-medium mb-1">+2%</span>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
           <p className="text-gray-500 text-xs font-medium uppercase">Vacant Units</p>
           <h3 className="text-2xl font-bold text-gray-800">{totalVacant}</h3>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
           <p className="text-gray-500 text-xs font-medium uppercase">Pending Applications</p>
           <h3 className="text-2xl font-bold text-indigo-600">{pendingApps}</h3>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
           <p className="text-gray-500 text-xs font-medium uppercase">Expiring (90 Days)</p>
           <h3 className="text-2xl font-bold text-orange-500">{expiringLeases.length}</h3>
        </div>
      </div>

      {/* Main Module */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex-1 flex flex-col min-h-[500px]">
        
        {/* Toolbar */}
        <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4 shrink-0">
           <div className="flex bg-gray-100 p-1 rounded-lg overflow-x-auto max-w-full">
             <button 
               onClick={() => setActiveTab('occupancy')}
               className={`px-4 py-2 text-sm font-medium rounded-md transition whitespace-nowrap ${activeTab === 'occupancy' ? 'bg-white shadow text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
             >
               Occupancy
             </button>
             <button 
               onClick={() => setActiveTab('marketing')}
               className={`px-4 py-2 text-sm font-medium rounded-md transition whitespace-nowrap ${activeTab === 'marketing' ? 'bg-white shadow text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
             >
               Marketing & Leads
             </button>
             <button 
               onClick={() => setActiveTab('applicants')}
               className={`px-4 py-2 text-sm font-medium rounded-md transition whitespace-nowrap ${activeTab === 'applicants' ? 'bg-white shadow text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
             >
               Applicants ({applicants.length})
             </button>
             <button 
               onClick={() => setActiveTab('turnover')}
               className={`px-4 py-2 text-sm font-medium rounded-md transition whitespace-nowrap ${activeTab === 'turnover' ? 'bg-white shadow text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
             >
               Turnover
             </button>
             <button 
               onClick={() => setActiveTab('retention')}
               className={`px-4 py-2 text-sm font-medium rounded-md transition whitespace-nowrap ${activeTab === 'retention' ? 'bg-white shadow text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
             >
               Retention
             </button>
           </div>

           {(activeTab === 'occupancy' || activeTab === 'turnover') && (
             <div className="flex items-center gap-2">
               <Building className="w-4 h-4 text-gray-400" />
               <select 
                 value={selectedProperty}
                 onChange={(e) => setSelectedProperty(e.target.value)}
                 className="text-sm border-none bg-transparent font-semibold text-gray-700 focus:ring-0 cursor-pointer"
               >
                 <option value="">All Properties</option>
                 {properties.map(p => (
                   <option key={p.id} value={p.id}>{p.name}</option>
                 ))}
               </select>
             </div>
           )}
        </div>

        {/* Content */}
        <div className="p-6 flex-1 overflow-y-auto">
          
          {activeTab === 'occupancy' && currentProperty && (
            <div className="animate-fadeIn">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-gray-800">Unit Status Matrix</h3>
                <div className="flex gap-4 text-xs">
                  <div className="flex items-center gap-1.5"><div className="w-3 h-3 bg-green-100 border border-green-300 rounded"></div> Occupied</div>
                  <div className="flex items-center gap-1.5"><div className="w-3 h-3 bg-gray-100 border border-gray-300 rounded"></div> Vacant</div>
                  <div className="flex items-center gap-1.5"><div className="w-3 h-3 bg-orange-100 border border-orange-300 rounded"></div> Maintenance</div>
                </div>
              </div>

              {/* Visual Grid Generation */}
              <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
                 {Array.from({ length: currentProperty.units }).map((_, i) => {
                   // Mock random status logic based on index
                   const unitNum = i + 101;
                   const isVacant = i % 12 === 0; // Every 12th unit vacant
                   const isMaintenance = i === 4; // Mock maintenance

                   return (
                     <div 
                        key={i} 
                        className={`aspect-square rounded-lg border flex flex-col items-center justify-center p-2 cursor-pointer transition hover:shadow-md relative group ${
                          isMaintenance ? 'bg-orange-50 border-orange-200' :
                          isVacant ? 'bg-gray-50 border-gray-200 hover:border-indigo-300' :
                          'bg-green-50 border-green-200'
                        }`}
                     >
                        <span className={`text-lg font-bold ${
                          isMaintenance ? 'text-orange-700' : isVacant ? 'text-gray-400' : 'text-green-700'
                        }`}>
                          {unitNum}
                        </span>
                        <span className="text-[10px] text-gray-500 font-medium">
                          {isMaintenance ? 'Maint' : isVacant ? 'Vacant' : 'Leased'}
                        </span>
                        
                        {/* Action Overlay */}
                        <div className="absolute inset-0 bg-white/95 rounded-lg flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition duration-200 p-2 z-10 border border-gray-200 shadow-sm">
                             {isVacant ? (
                               <button 
                                 onClick={() => onInviteTenant && onInviteTenant(currentProperty.id, unitNum.toString())}
                                 className="w-full bg-indigo-600 text-white rounded text-[10px] py-1 font-bold flex items-center justify-center gap-1"
                               >
                                 <Send className="w-3 h-3" /> Invite
                               </button>
                             ) : (
                               <button 
                                 onClick={() => onStartInspection && onStartInspection(currentProperty.id, unitNum.toString())}
                                 className="w-full bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 rounded text-[10px] py-1 font-bold flex items-center justify-center gap-1"
                               >
                                 <ClipboardList className="w-3 h-3" /> Inspect
                               </button>
                             )}
                        </div>
                     </div>
                   );
                 })}
              </div>
            </div>
          )}

          {activeTab === 'marketing' && (
             <div className="h-full">
                <MarketingHub properties={properties} listings={MOCK_LISTINGS} leads={MOCK_LEADS} />
             </div>
          )}

          {activeTab === 'turnover' && (
             <div className="h-full">
               <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mb-6 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                       <PaintBucket className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-blue-900 text-sm">Make-Ready Operations</h4>
                      <p className="text-blue-800 text-xs">Avg. Turn Time: 12 Days (Target: 7 Days)</p>
                    </div>
                  </div>
                  <button className="text-xs bg-white border border-blue-200 text-blue-700 font-bold px-3 py-1.5 rounded hover:bg-blue-50">
                    Download Report
                  </button>
               </div>
               <div className="h-[calc(100%-100px)]">
                 <TurnoverBoard 
                    turnovers={selectedProperty ? MOCK_TURNOVERS.filter(t => t.propertyId === selectedProperty) : MOCK_TURNOVERS} 
                    properties={properties} 
                 />
               </div>
             </div>
          )}

          {activeTab === 'applicants' && (
            <div className="animate-fadeIn">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                      <th className="px-4 py-3 font-semibold rounded-l-lg">Name</th>
                      <th className="px-4 py-3 font-semibold">Applied For</th>
                      <th className="px-4 py-3 font-semibold">Status</th>
                      <th className="px-4 py-3 font-semibold">Credit</th>
                      <th className="px-4 py-3 font-semibold">Income</th>
                      <th className="px-4 py-3 font-semibold text-right rounded-r-lg">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {applicants.map(app => (
                      <tr 
                        key={app.id} 
                        onClick={() => setSelectedApplicant(app)}
                        className="hover:bg-gray-50 transition cursor-pointer"
                      >
                        <td className="px-4 py-4">
                           <div className="flex items-center gap-3">
                             <div className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-xs">
                               {app.name.charAt(0)}
                             </div>
                             <div>
                               <p className="font-semibold text-sm text-gray-900">{app.name}</p>
                               <p className="text-xs text-gray-400">{app.email}</p>
                             </div>
                           </div>
                        </td>
                        <td className="px-4 py-4">
                           <div className="text-sm">
                             <span className="font-medium text-gray-700">Unit {app.unitId}</span>
                             <p className="text-xs text-gray-400">{properties.find(p => p.id === app.propertyId)?.name}</p>
                           </div>
                        </td>
                        <td className="px-4 py-4">
                           <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wide ${
                              app.status === 'Screening' ? 'bg-yellow-100 text-yellow-700' :
                              app.status === 'Approved' ? 'bg-green-100 text-green-700' :
                              app.status === 'Lease Sent' ? 'bg-blue-100 text-blue-700' :
                              'bg-purple-100 text-purple-700'
                           }`}>
                             {app.status}
                           </span>
                        </td>
                        <td className="px-4 py-4 text-sm font-mono text-gray-600">
                          {app.creditScore || 'N/A'}
                        </td>
                        <td className="px-4 py-4 text-sm font-mono text-gray-600">
                          {app.monthlyIncome ? `$${app.monthlyIncome.toLocaleString()}/mo` : 'N/A'}
                        </td>
                        <td className="px-4 py-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                             {app.status === 'Screening' && (
                               <button 
                                 onClick={(e) => { e.stopPropagation(); setSelectedApplicant(app); }}
                                 className="text-xs bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded transition shadow-sm"
                               >
                                 Review
                               </button>
                             )}
                             {app.status === 'Approved' && (
                               <button 
                                 onClick={(e) => { e.stopPropagation(); openLeaseGenerator(app); }}
                                 className="text-xs bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded transition shadow-sm flex items-center gap-1"
                               >
                                 <FileSignature className="w-3 h-3" /> Send Lease
                               </button>
                             )}
                             <button className="text-gray-400 hover:text-gray-600 p-1">
                               <MoreHorizontal className="w-4 h-4" />
                             </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'retention' && (
            <div className="animate-fadeIn">
              <div className="bg-orange-50 border border-orange-100 rounded-lg p-4 mb-6 flex items-start gap-3">
                 <AlertCircle className="w-5 h-5 text-orange-500 mt-0.5" />
                 <div>
                   <h4 className="font-bold text-orange-900 text-sm">Lease Expirations Detected</h4>
                   <p className="text-orange-800 text-xs">
                     There are {expiringLeases.length} leases expiring in the next 90 days. Proactive renewals can increase retention by 40%.
                   </p>
                 </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                   <thead>
                     <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                       <th className="px-4 py-3 font-semibold">Tenant / Unit</th>
                       <th className="px-4 py-3 font-semibold">Lease Ends</th>
                       <th className="px-4 py-3 font-semibold">Current Rent</th>
                       <th className="px-4 py-3 font-semibold">Status</th>
                       <th className="px-4 py-3 font-semibold text-right">Actions</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-100">
                     {expiringLeases.map(lease => {
                        const existingOffer = renewalOffers.find(r => r.unitId === lease.unit && r.propertyId === lease.propertyId);
                        
                        return (
                          <tr key={lease.id} className="hover:bg-gray-50 transition">
                             <td className="px-4 py-4">
                                <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center font-bold text-xs text-gray-600">
                                    {lease.tenant.charAt(0)}
                                  </div>
                                  <div>
                                    <p className="font-bold text-sm text-gray-900">{lease.tenant}</p>
                                    <p className="text-xs text-gray-500">Unit {lease.unit} • {properties.find(p => p.id === lease.propertyId)?.name}</p>
                                  </div>
                                </div>
                             </td>
                             <td className="px-4 py-4">
                                <span className="text-sm font-medium text-orange-600 flex items-center gap-1">
                                  <Clock className="w-3 h-3" /> {new Date(lease.expiry).toLocaleDateString()}
                                </span>
                             </td>
                             <td className="px-4 py-4 font-mono text-sm text-gray-600">
                                ${lease.rent.toLocaleString()}
                             </td>
                             <td className="px-4 py-4">
                                {existingOffer ? (
                                   <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wide ${
                                      existingOffer.status === 'Accepted' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                                   }`}>
                                      {existingOffer.status === 'Accepted' ? 'Renewed' : 'Offer Sent'}
                                   </span>
                                ) : (
                                   <span className="px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wide bg-gray-100 text-gray-500">
                                      Not Started
                                   </span>
                                )}
                             </td>
                             <td className="px-4 py-4 text-right">
                                {existingOffer ? (
                                   <button className="text-gray-400 text-xs cursor-not-allowed">View Offer</button>
                                ) : (
                                   <button 
                                     onClick={() => onStartRenewal && onStartRenewal(lease.tenant, lease.rent, lease.propertyId, lease.unit)}
                                     className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded text-xs font-bold transition shadow-sm flex items-center gap-1 ml-auto"
                                   >
                                      <RefreshCcw className="w-3 h-3" /> Create Offer
                                   </button>
                                )}
                             </td>
                          </tr>
                        );
                     })}
                   </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Screening Report Modal */}
      {selectedApplicant && (
        <ScreeningReport
          applicant={selectedApplicant}
          screening={MOCK_SCREENINGS.find(s => s.applicantId === selectedApplicant.id) || {
            // Fallback for demo if ID doesn't match mock data
            applicantId: selectedApplicant.id,
            creditScore: 700,
            paymentHistory: 100,
            creditUtilization: 20,
            derogatoryMarks: 0,
            criminalRecord: 'Clear',
            evictionRecord: 'Clear',
            employmentStatus: 'Employed',
            annualIncome: selectedApplicant.monthlyIncome ? selectedApplicant.monthlyIncome * 12 : 60000,
            debtToIncome: 25,
            recommendation: 'Approve'
          }}
          onClose={() => setSelectedApplicant(null)}
          onApprove={() => {
            // Toast handled by parent or silenced in this view
            setSelectedApplicant(null);
          }}
          onDecline={() => {
            setSelectedApplicant(null);
          }}
        />
      )}

      {/* Lease Generation Modal */}
      {isLeaseModalOpen && leaseApplicant && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
           <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden flex flex-col max-h-[85vh]">
              <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                 <h3 className="font-bold text-gray-800 text-lg flex items-center gap-2">
                   <FileSignature className="w-5 h-5 text-indigo-600" /> Prepare Lease Agreement
                 </h3>
                 <button onClick={() => setIsLeaseModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                   <X className="w-5 h-5" />
                 </button>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6 flex flex-col">
                 <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="p-3 bg-gray-50 rounded border border-gray-100">
                       <p className="text-xs text-gray-500 uppercase">Tenant</p>
                       <p className="font-bold text-gray-800">{leaseApplicant.name}</p>
                    </div>
                    <div className="p-3 bg-gray-50 rounded border border-gray-100">
                       <p className="text-xs text-gray-500 uppercase">Unit</p>
                       <p className="font-bold text-gray-800">Unit {leaseApplicant.unitId}</p>
                    </div>
                 </div>

                 <div className="flex-1 relative mb-4">
                    {isGeneratingLease && (
                       <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center z-10 rounded-lg">
                          <div className="text-center">
                             <Loader2 className="w-8 h-8 text-indigo-600 animate-spin mx-auto mb-2" />
                             <p className="text-indigo-900 font-bold">Drafting legal terms...</p>
                          </div>
                       </div>
                    )}
                    <textarea 
                      className="w-full h-full min-h-[300px] border border-gray-300 rounded-lg p-4 font-mono text-sm leading-relaxed outline-none focus:border-indigo-500"
                      value={leaseContent}
                      onChange={(e) => setLeaseContent(e.target.value)}
                      placeholder="Click 'Generate with AI' to draft the lease..."
                    />
                 </div>

                 <div className="flex justify-between items-center">
                    <button 
                      onClick={handleGenerateLease}
                      disabled={isGeneratingLease}
                      className="text-indigo-600 font-bold text-sm flex items-center gap-2 hover:bg-indigo-50 px-3 py-2 rounded transition"
                    >
                      <Sparkles className="w-4 h-4" /> 
                      {leaseContent ? 'Regenerate with AI' : 'Generate with AI'}
                    </button>
                    <div className="flex gap-2">
                       <button onClick={() => setIsLeaseModalOpen(false)} className="px-4 py-2 text-gray-600 font-medium hover:bg-gray-50 rounded-lg">Cancel</button>
                       <button 
                         onClick={handleSendLease}
                         disabled={!leaseContent}
                         className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 disabled:opacity-50 shadow-sm"
                       >
                         Send for Signature
                       </button>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}

    </div>
  );
};