import React, { useState } from 'react';
import { Property, Project } from '../types';
import { 
  Briefcase, 
  TrendingUp, 
  Calendar, 
  DollarSign, 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  Plus, 
  ArrowRight,
  BarChart2
} from 'lucide-react';

interface CapexProjectsProps {
  properties: Property[];
  projects: Project[];
}

export const CapexProjects: React.FC<CapexProjectsProps> = ({ properties, projects }) => {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const selectedProject = projects.find(p => p.id === selectedProjectId);

  const calculateROI = (project: Project) => {
    if (!project.projectedRentIncrease) return 0;
    const annualIncrease = project.projectedRentIncrease * 12;
    // Simple ROI: Annual Return / Cost
    return ((annualIncrease / project.budget) * 100).toFixed(1);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-fadeIn h-full flex flex-col">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Capital Projects (CapEx)</h2>
          <p className="text-gray-500">Track renovations, large repairs, and value-add projects.</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-bold shadow-lg shadow-indigo-200 transition flex items-center gap-2">
          <Plus className="w-5 h-5" /> New Project
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 h-full min-h-[500px]">
        
        {/* Project List */}
        <div className={`${selectedProject ? 'hidden lg:flex lg:w-1/3' : 'w-full'} flex-col gap-4`}>
           {projects.map(project => {
             const property = properties.find(p => p.id === project.propertyId);
             const isOverBudget = project.spent > project.budget;
             
             return (
               <div 
                 key={project.id} 
                 onClick={() => setSelectedProjectId(project.id)}
                 className={`bg-white rounded-xl p-5 border cursor-pointer transition hover:shadow-md ${
                   selectedProjectId === project.id ? 'border-indigo-600 ring-2 ring-indigo-50' : 'border-gray-200'
                 }`}
               >
                  <div className="flex justify-between items-start mb-2">
                     <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide border ${
                        project.status === 'Completed' ? 'bg-green-50 text-green-700 border-green-100' :
                        project.status === 'In Progress' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                        project.status === 'Planning' ? 'bg-purple-50 text-purple-700 border-purple-100' :
                        'bg-gray-100 text-gray-600 border-gray-200'
                     }`}>
                        {project.status}
                     </span>
                     <span className="text-xs text-gray-500 font-mono">
                        {property?.name}
                     </span>
                  </div>
                  
                  <h3 className="font-bold text-gray-800 text-lg mb-1">{project.title}</h3>
                  <p className="text-xs text-gray-500 mb-4 flex items-center gap-1">
                     <Calendar className="w-3 h-3" /> {new Date(project.startDate).toLocaleDateString()} - {new Date(project.endDate).toLocaleDateString()}
                  </p>

                  <div className="space-y-3">
                     {/* Progress Bar */}
                     <div>
                        <div className="flex justify-between text-xs mb-1">
                           <span className="text-gray-600 font-medium">Timeline</span>
                           <span className="font-bold text-indigo-600">{project.progress}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                           <div className="h-full bg-indigo-500 rounded-full transition-all" style={{ width: `${project.progress}%` }}></div>
                        </div>
                     </div>

                     {/* Budget Bar */}
                     <div>
                        <div className="flex justify-between text-xs mb-1">
                           <span className="text-gray-600 font-medium">Budget</span>
                           <span className={`font-bold ${isOverBudget ? 'text-red-600' : 'text-green-600'}`}>
                              ${project.spent.toLocaleString()} / ${project.budget.toLocaleString()}
                           </span>
                        </div>
                        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                           <div 
                             className={`h-full rounded-full transition-all ${isOverBudget ? 'bg-red-500' : 'bg-green-500'}`} 
                             style={{ width: `${Math.min(100, (project.spent / project.budget) * 100)}%` }}
                           ></div>
                        </div>
                     </div>
                  </div>
               </div>
             );
           })}
        </div>

        {/* Detail View */}
        {selectedProject ? (
           <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col overflow-hidden animate-fadeIn">
              
              {/* Detail Header */}
              <div className="p-6 border-b border-gray-100 flex justify-between items-start bg-gray-50">
                 <div>
                    <h2 className="text-2xl font-bold text-gray-900">{selectedProject.title}</h2>
                    <p className="text-gray-500 text-sm mt-1">
                       {properties.find(p => p.id === selectedProject.propertyId)?.name} • {selectedProject.type}
                    </p>
                 </div>
                 <div className="flex gap-2">
                    <button className="text-gray-500 bg-white border border-gray-200 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-gray-50 transition">Edit Project</button>
                    <button onClick={() => setSelectedProjectId(null)} className="lg:hidden text-indigo-600 font-bold text-sm">Close</button>
                 </div>
              </div>

              <div className="p-6 overflow-y-auto space-y-8">
                 
                 {/* ROI Card */}
                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100 flex flex-col justify-center">
                       <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-1">Total Budget</span>
                       <div className="flex items-center gap-2">
                          <DollarSign className="w-5 h-5 text-indigo-600" />
                          <span className="text-2xl font-bold text-indigo-900">${selectedProject.budget.toLocaleString()}</span>
                       </div>
                    </div>
                    <div className="p-4 bg-green-50 rounded-xl border border-green-100 flex flex-col justify-center">
                       <span className="text-xs font-bold text-green-500 uppercase tracking-wider mb-1">Projected ROI</span>
                       <div className="flex items-center gap-2">
                          <TrendingUp className="w-5 h-5 text-green-600" />
                          <span className="text-2xl font-bold text-green-900">{calculateROI(selectedProject)}%</span>
                       </div>
                       <span className="text-[10px] text-green-700">Annualized Return</span>
                    </div>
                    <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 flex flex-col justify-center">
                       <span className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-1">Value Add</span>
                       <div className="flex items-center gap-2">
                          <BarChart2 className="w-5 h-5 text-blue-600" />
                          <span className="text-2xl font-bold text-blue-900">+${(selectedProject.projectedRentIncrease || 0).toLocaleString()}/mo</span>
                       </div>
                       <span className="text-[10px] text-blue-700">Rent Increase</span>
                    </div>
                 </div>

                 {/* Milestones / Gantt */}
                 <div>
                    <h3 className="font-bold text-gray-800 text-lg mb-4 flex items-center gap-2">
                       <Clock className="w-5 h-5 text-gray-400" /> Project Timeline
                    </h3>
                    
                    <div className="relative border-l-2 border-gray-200 ml-4 space-y-8 pl-8 py-2">
                       {selectedProject.milestones.map((milestone, idx) => (
                          <div key={milestone.id} className="relative">
                             {/* Dot */}
                             <div className={`absolute -left-[41px] top-1 w-6 h-6 rounded-full border-4 border-white flex items-center justify-center ${
                                milestone.status === 'Completed' ? 'bg-green-500' :
                                milestone.status === 'In Progress' ? 'bg-blue-500' :
                                milestone.status === 'Delayed' ? 'bg-red-500' : 'bg-gray-300'
                             }`}>
                                {milestone.status === 'Completed' && <CheckCircle className="w-3 h-3 text-white" />}
                             </div>
                             
                             <div className="flex justify-between items-start bg-white p-4 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition">
                                <div>
                                   <h4 className="font-bold text-gray-800">{milestone.title}</h4>
                                   <p className="text-xs text-gray-500">{new Date(milestone.date).toLocaleDateString()}</p>
                                </div>
                                <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                                   milestone.status === 'Completed' ? 'bg-green-100 text-green-700' :
                                   milestone.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
                                   milestone.status === 'Delayed' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'
                                }`}>
                                   {milestone.status}
                                </span>
                             </div>
                          </div>
                       ))}
                    </div>
                 </div>

                 {/* Vendors & Costs */}
                 <div>
                    <h3 className="font-bold text-gray-800 text-lg mb-4 flex items-center gap-2">
                       <Briefcase className="w-5 h-5 text-gray-400" /> Contractors & Invoices
                    </h3>
                    <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 text-center text-sm text-gray-500">
                       <p>View linked invoices and work orders in the Financials module.</p>
                       <button className="text-indigo-600 font-bold mt-2 hover:underline flex items-center justify-center gap-1 mx-auto">
                          View 4 Invoices <ArrowRight className="w-4 h-4" />
                       </button>
                    </div>
                 </div>

              </div>
           </div>
        ) : (
           <div className="flex-1 bg-gray-50 rounded-xl border border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400">
              <Briefcase className="w-12 h-12 mb-4 opacity-20" />
              <p>Select a project to view details.</p>
           </div>
        )}

      </div>
    </div>
  );
};