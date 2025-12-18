import React, { useState } from 'react';
import { Property, Violation } from '../types';
import { 
  ShieldAlert, 
  Plus, 
  FileText, 
  Gavel, 
  CheckCircle, 
  Clock, 
  Search, 
  AlertTriangle,
  Send,
  Download
} from 'lucide-react';

interface LegalComplianceProps {
  properties: Property[];
  violations: Violation[];
}

export const LegalCompliance: React.FC<LegalComplianceProps> = ({ properties, violations: initialViolations }) => {
  const [violations, setViolations] = useState<Violation[]>(initialViolations);
  const [activeTab, setActiveTab] = useState<'violations' | 'notices'>('violations');
  const [showAddModal, setShowAddModal] = useState(false);
  
  // New Violation Form State
  const [newType, setNewType] = useState<Violation['type']>('Noise');
  const [newPropId, setNewPropId] = useState(properties[0]?.id || '');
  const [newUnit, setNewUnit] = useState('');
  const [newTenant, setNewTenant] = useState('');
  const [newDesc, setNewDesc] = useState('');

  const handleAddViolation = (e: React.FormEvent) => {
    e.preventDefault();
    const violation: Violation = {
      id: Math.random().toString(36).substr(2, 9),
      propertyId: newPropId,
      unitId: newUnit,
      tenantName: newTenant,
      type: newType,
      description: newDesc,
      date: new Date().toISOString(),
      status: 'Draft',
      history: [{ date: new Date().toISOString(), action: 'Violation Logged' }]
    };
    setViolations([violation, ...violations]);
    setShowAddModal(false);
    // Reset
    setNewUnit('');
    setNewTenant('');
    setNewDesc('');
  };

  const updateStatus = (id: string, newStatus: Violation['status'], action: string) => {
    setViolations(violations.map(v => v.id === id ? {
      ...v,
      status: newStatus,
      history: [...v.history, { date: new Date().toISOString(), action }]
    } : v));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fadeIn h-full flex flex-col">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Legal & Compliance</h2>
          <p className="text-gray-500">Track lease violations and manage risk.</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-lg font-bold shadow-lg shadow-red-200 transition flex items-center gap-2"
        >
          <ShieldAlert className="w-5 h-5" /> Log Incident
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col min-h-[500px]">
        
        {/* Tabs */}
        <div className="flex border-b border-gray-100">
           <button
             onClick={() => setActiveTab('violations')}
             className={`flex-1 py-4 text-sm font-bold flex items-center justify-center gap-2 border-b-2 transition ${
               activeTab === 'violations' ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50' : 'border-transparent text-gray-500 hover:text-gray-700'
             }`}
           >
             <AlertTriangle className="w-5 h-5" /> Violation Tracker
           </button>
           <button
             onClick={() => setActiveTab('notices')}
             className={`flex-1 py-4 text-sm font-bold flex items-center justify-center gap-2 border-b-2 transition ${
               activeTab === 'notices' ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50' : 'border-transparent text-gray-500 hover:text-gray-700'
             }`}
           >
             <Gavel className="w-5 h-5" /> Eviction & Legal
           </button>
        </div>

        <div className="p-6 overflow-y-auto">
           {activeTab === 'violations' && (
             <div className="space-y-4">
                {violations.length === 0 && (
                  <div className="text-center py-12 text-gray-400">No active violations.</div>
                )}
                
                {violations.map(v => (
                  <div key={v.id} className="border border-gray-200 rounded-xl p-5 hover:bg-gray-50 transition group">
                     <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center gap-3">
                           <span className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wide ${
                              v.type === 'Noise' ? 'bg-yellow-100 text-yellow-700' :
                              v.type === 'Smoking' ? 'bg-orange-100 text-orange-700' :
                              'bg-red-100 text-red-700'
                           }`}>
                             {v.type} Violation
                           </span>
                           <h4 className="font-bold text-gray-800">{v.tenantName} (Unit {v.unitId})</h4>
                        </div>
                        <span className={`text-xs font-bold px-2 py-1 rounded ${
                           v.status === 'Resolved' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                        }`}>
                           {v.status}
                        </span>
                     </div>
                     
                     <p className="text-sm text-gray-600 mb-4 bg-white p-3 rounded border border-gray-100">
                        {v.description}
                     </p>

                     <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                        <span className="text-xs text-gray-400">Reported: {new Date(v.date).toLocaleDateString()}</span>
                        
                        <div className="flex gap-2">
                           {v.status === 'Draft' && (
                             <button 
                               onClick={() => updateStatus(v.id, 'Notice Sent', 'Warning Notice Generated & Sent')}
                               className="text-xs bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded font-bold transition flex items-center gap-1"
                             >
                               <Send className="w-3 h-3" /> Send Warning
                             </button>
                           )}
                           {v.status === 'Notice Sent' && (
                             <button 
                               onClick={() => updateStatus(v.id, 'Fined', '$100 Fine Applied')}
                               className="text-xs bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded font-bold transition flex items-center gap-1"
                             >
                               <Gavel className="w-3 h-3" /> Apply Fine
                             </button>
                           )}
                           {v.status !== 'Resolved' && (
                             <button 
                               onClick={() => updateStatus(v.id, 'Resolved', 'Issue marked as resolved')}
                               className="text-xs bg-green-600 hover:bg-green-700 text-white px-3 py-1.5 rounded font-bold transition flex items-center gap-1"
                             >
                               <CheckCircle className="w-3 h-3" /> Resolve
                             </button>
                           )}
                        </div>
                     </div>
                  </div>
                ))}
             </div>
           )}

           {activeTab === 'notices' && (
             <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                   <FileText className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="font-bold text-gray-800 text-lg mb-2">Legal Document Generator</h3>
                <p className="text-gray-500 max-w-md mb-6">
                  Automatically generate state-specific "Pay or Quit" and "Cure or Quit" notices based on lease violations.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-lg">
                   <button className="p-4 border border-gray-200 rounded-xl hover:border-indigo-500 hover:shadow-md transition text-left group">
                      <h4 className="font-bold text-gray-800 group-hover:text-indigo-600">3-Day Notice to Pay</h4>
                      <p className="text-xs text-gray-500 mt-1">Use for non-payment of rent.</p>
                   </button>
                   <button className="p-4 border border-gray-200 rounded-xl hover:border-indigo-500 hover:shadow-md transition text-left group">
                      <h4 className="font-bold text-gray-800 group-hover:text-indigo-600">Notice to Cure</h4>
                      <p className="text-xs text-gray-500 mt-1">Use for lease violations (pets, noise).</p>
                   </button>
                </div>
             </div>
           )}
        </div>
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
           <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden">
              <div className="p-5 border-b border-gray-100 bg-red-50 flex justify-between items-center">
                 <h3 className="font-bold text-red-900 flex items-center gap-2">
                   <ShieldAlert className="w-5 h-5" /> Log Incident
                 </h3>
                 <button onClick={() => setShowAddModal(false)} className="text-red-400 hover:text-red-700">Close</button>
              </div>
              <form onSubmit={handleAddViolation} className="p-6 space-y-4">
                 <div>
                   <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Type</label>
                   <select 
                     value={newType} 
                     onChange={e => setNewType(e.target.value as any)}
                     className="w-full border border-gray-300 rounded-lg p-2 text-sm"
                   >
                     <option value="Noise">Noise Complaint</option>
                     <option value="Smoking">Smoking</option>
                     <option value="Pet">Unauthorized Pet</option>
                     <option value="Alteration">Illegal Alteration</option>
                     <option value="Other">Other</option>
                   </select>
                 </div>
                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Property</label>
                       <select 
                         value={newPropId}
                         onChange={e => setNewPropId(e.target.value)}
                         className="w-full border border-gray-300 rounded-lg p-2 text-sm"
                       >
                         {properties.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                       </select>
                    </div>
                    <div>
                       <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Unit</label>
                       <input 
                         type="text" 
                         value={newUnit}
                         onChange={e => setNewUnit(e.target.value)}
                         className="w-full border border-gray-300 rounded-lg p-2 text-sm"
                         required
                       />
                    </div>
                 </div>
                 <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Tenant Name</label>
                    <input 
                      type="text" 
                      value={newTenant}
                      onChange={e => setNewTenant(e.target.value)}
                      className="w-full border border-gray-300 rounded-lg p-2 text-sm"
                      required
                    />
                 </div>
                 <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Description</label>
                    <textarea 
                      value={newDesc}
                      onChange={e => setNewDesc(e.target.value)}
                      className="w-full border border-gray-300 rounded-lg p-2 text-sm h-24"
                      required
                    />
                 </div>
                 <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 rounded-lg shadow-sm">
                    Create Incident Record
                 </button>
              </form>
           </div>
        </div>
      )}

    </div>
  );
};