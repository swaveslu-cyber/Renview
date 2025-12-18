import React, { useState } from 'react';
import { AutomationWorkflow } from '../types';
import { 
  Zap, 
  Plus, 
  Play, 
  Settings, 
  Trash2, 
  CheckCircle, 
  AlertCircle, 
  ArrowRight,
  Filter,
  Mail,
  MessageSquare,
  User,
  DollarSign
} from 'lucide-react';

interface WorkflowAutomationProps {
  workflows: AutomationWorkflow[];
  onAddWorkflow: (workflow: AutomationWorkflow) => void;
  onToggleWorkflow: (id: string) => void;
  onDeleteWorkflow: (id: string) => void;
}

export const WorkflowAutomation: React.FC<WorkflowAutomationProps> = ({ 
  workflows, 
  onAddWorkflow, 
  onToggleWorkflow,
  onDeleteWorkflow
}) => {
  const [isCreating, setIsCreating] = useState(false);
  const [newWorkflow, setNewWorkflow] = useState<Partial<AutomationWorkflow>>({
    trigger: 'Ticket Created',
    action: 'Send Email',
    active: true
  });

  const handleCreate = () => {
    if (!newWorkflow.name || !newWorkflow.target) return;
    
    onAddWorkflow({
      id: Math.random().toString(36).substr(2, 9),
      name: newWorkflow.name,
      trigger: newWorkflow.trigger as any,
      condition: newWorkflow.condition,
      action: newWorkflow.action as any,
      target: newWorkflow.target,
      active: true,
      lastRun: undefined
    });
    setIsCreating(false);
    setNewWorkflow({ trigger: 'Ticket Created', action: 'Send Email', active: true });
  };

  const getIcon = (trigger: string) => {
    switch (trigger) {
      case 'Ticket Created': return <AlertCircle className="w-5 h-5 text-orange-500" />;
      case 'Rent Overdue': return <DollarSign className="w-5 h-5 text-red-500" />;
      default: return <Zap className="w-5 h-5 text-blue-500" />;
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fadeIn h-full flex flex-col">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Automation Workflows</h2>
          <p className="text-gray-500">Streamline operations with "If This, Then That" rules.</p>
        </div>
        <button 
          onClick={() => setIsCreating(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-bold shadow-lg shadow-indigo-200 transition flex items-center gap-2"
        >
          <Plus className="w-5 h-5" /> New Workflow
        </button>
      </div>

      {/* Creation Form */}
      {isCreating && (
        <div className="bg-white rounded-xl shadow-lg border border-indigo-100 p-6 animate-slideDown">
           <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
             <Zap className="w-5 h-5 text-indigo-600" /> Create Automation
           </h3>
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
              <div>
                 <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Name</label>
                 <input 
                   type="text" 
                   className="w-full border border-gray-300 rounded-lg p-2 text-sm"
                   placeholder="e.g. Auto-Reply"
                   value={newWorkflow.name || ''}
                   onChange={e => setNewWorkflow({...newWorkflow, name: e.target.value})}
                 />
              </div>
              <div>
                 <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Trigger (When)</label>
                 <select 
                   className="w-full border border-gray-300 rounded-lg p-2 text-sm bg-white"
                   value={newWorkflow.trigger}
                   onChange={e => setNewWorkflow({...newWorkflow, trigger: e.target.value as any})}
                 >
                   <option>Ticket Created</option>
                   <option>Rent Overdue</option>
                   <option>Lease Expiring</option>
                   <option>Move-Out Scheduled</option>
                 </select>
              </div>
              <div>
                 <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Condition (If)</label>
                 <input 
                   type="text" 
                   className="w-full border border-gray-300 rounded-lg p-2 text-sm"
                   placeholder="e.g. Priority = High"
                   value={newWorkflow.condition || ''}
                   onChange={e => setNewWorkflow({...newWorkflow, condition: e.target.value})}
                 />
              </div>
              <div>
                 <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Action (Then)</label>
                 <select 
                   className="w-full border border-gray-300 rounded-lg p-2 text-sm bg-white"
                   value={newWorkflow.action}
                   onChange={e => setNewWorkflow({...newWorkflow, action: e.target.value as any})}
                 >
                   <option>Send Email</option>
                   <option>Send SMS</option>
                   <option>Assign Vendor</option>
                   <option>Apply Fee</option>
                   <option>Create Task</option>
                 </select>
              </div>
           </div>
           
           <div className="flex justify-between items-end">
              <div className="w-full max-w-xs">
                 <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Target / Recipient</label>
                 <input 
                   type="text" 
                   className="w-full border border-gray-300 rounded-lg p-2 text-sm"
                   placeholder="e.g. Tenant, Manager, Mario's Plumbing"
                   value={newWorkflow.target || ''}
                   onChange={e => setNewWorkflow({...newWorkflow, target: e.target.value})}
                 />
              </div>
              <div className="flex gap-2">
                 <button onClick={() => setIsCreating(false)} className="px-4 py-2 text-gray-600 font-bold hover:bg-gray-100 rounded-lg">Cancel</button>
                 <button onClick={handleCreate} className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 shadow-sm">Save Rule</button>
              </div>
           </div>
        </div>
      )}

      {/* Workflow List */}
      <div className="space-y-4">
         {workflows.map(wf => (
           <div key={wf.id} className={`bg-white rounded-xl border p-5 transition flex items-center gap-6 group ${wf.active ? 'border-gray-200 hover:border-indigo-300 hover:shadow-md' : 'border-gray-100 opacity-70 bg-gray-50'}`}>
              
              {/* Trigger Icon */}
              <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${wf.active ? 'bg-indigo-50 border-2 border-indigo-100' : 'bg-gray-200'}`}>
                 {getIcon(wf.trigger)}
              </div>

              {/* Details */}
              <div className="flex-1">
                 <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-bold text-gray-800 text-lg">{wf.name}</h3>
                    {wf.active ? (
                      <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold uppercase tracking-wide flex items-center gap-1">
                        <CheckCircle className="w-3 h-3" /> Active
                      </span>
                    ) : (
                      <span className="text-[10px] bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full font-bold uppercase tracking-wide">
                        Paused
                      </span>
                    )}
                 </div>
                 
                 <div className="flex items-center gap-3 text-sm text-gray-600">
                    <span className="font-medium bg-gray-100 px-2 py-0.5 rounded text-xs">When {wf.trigger}</span>
                    <ArrowRight className="w-4 h-4 text-gray-400" />
                    {wf.condition && (
                      <>
                        <span className="font-medium bg-gray-100 px-2 py-0.5 rounded text-xs flex items-center gap-1">
                          <Filter className="w-3 h-3" /> {wf.condition}
                        </span>
                        <ArrowRight className="w-4 h-4 text-gray-400" />
                      </>
                    )}
                    <span className="font-bold text-indigo-600 flex items-center gap-1">
                       {wf.action} &rarr; {wf.target}
                    </span>
                 </div>
              </div>

              {/* Stats */}
              <div className="text-right text-xs text-gray-400 hidden md:block">
                 <p>Last run:</p>
                 <p className="font-mono text-gray-600">{wf.lastRun ? new Date(wf.lastRun).toLocaleDateString() : 'Never'}</p>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 border-l border-gray-100 pl-4">
                 <button 
                   onClick={() => onToggleWorkflow(wf.id)}
                   className={`p-2 rounded-lg transition ${wf.active ? 'text-indigo-600 hover:bg-indigo-50' : 'text-gray-400 hover:bg-gray-200'}`}
                   title={wf.active ? "Pause" : "Activate"}
                 >
                   {wf.active ? <Play className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5" />}
                 </button>
                 <button 
                   onClick={() => onDeleteWorkflow(wf.id)}
                   className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                   title="Delete"
                 >
                   <Trash2 className="w-5 h-5" />
                 </button>
              </div>

           </div>
         ))}
         
         {workflows.length === 0 && !isCreating && (
           <div className="text-center py-16 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
              <Zap className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-600">No active workflows</h3>
              <p className="text-gray-400 mb-6">Automate your property management tasks.</p>
              <button onClick={() => setIsCreating(true)} className="text-indigo-600 font-bold hover:underline">Create your first rule</button>
           </div>
         )}
      </div>

    </div>
  );
};