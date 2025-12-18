import React from 'react';
import { Turnover, TurnoverStatus, Property } from '../types';
import { 
  CheckCircle, 
  Circle, 
  Clock, 
  DollarSign, 
  AlertTriangle, 
  MoreHorizontal, 
  ArrowRight,
  Home
} from 'lucide-react';

interface TurnoverBoardProps {
  turnovers: Turnover[];
  properties: Property[];
}

const COLUMNS: { id: TurnoverStatus; title: string; color: string }[] = [
  { id: 'Move-Out', title: 'Move Out Pending', color: 'border-l-gray-400' },
  { id: 'Inspection', title: 'Inspection', color: 'border-l-yellow-500' },
  { id: 'Maintenance', title: 'Repairs / Maint', color: 'border-l-orange-500' },
  { id: 'Cleaning', title: 'Cleaning', color: 'border-l-blue-500' },
  { id: 'Marketing', title: 'Marketing', color: 'border-l-purple-500' },
  { id: 'Ready', title: 'Ready for Lease', color: 'border-l-green-500' },
];

export const TurnoverBoard: React.FC<TurnoverBoardProps> = ({ turnovers, properties }) => {
  
  // Helper to calculate days vacant
  const getDaysVacant = (moveOutDate: string) => {
    const diff = new Date().getTime() - new Date(moveOutDate).getTime();
    const days = Math.ceil(diff / (1000 * 3600 * 24));
    return days > 0 ? days : 0; // If future date, return 0
  };

  return (
    <div className="h-full overflow-x-auto pb-4 animate-fadeIn">
      <div className="flex gap-6 min-w-[1600px] h-full">
        {COLUMNS.map((col) => {
          const items = turnovers.filter(t => t.status === col.id);
          
          return (
            <div key={col.id} className="flex-1 flex flex-col min-w-[280px] h-full">
              {/* Header */}
              <div className="flex items-center justify-between mb-4 px-1">
                <h3 className="font-bold text-gray-700 text-sm flex items-center gap-2">
                   <div className={`w-3 h-3 rounded-full border-2 ${col.color.replace('border-l-', 'bg-').replace('500', '200').replace('400', '200')} ${col.color.replace('border-l-', 'border-')}`}></div>
                   {col.title}
                   <span className="bg-gray-100 text-gray-500 text-xs px-2 py-0.5 rounded-full font-medium">
                     {items.length}
                   </span>
                </h3>
              </div>

              {/* Column Content */}
              <div className="flex-1 bg-gray-100/50 rounded-xl p-3 flex flex-col gap-3 overflow-y-auto border border-gray-100">
                 {items.map(turnover => {
                   const property = properties.find(p => p.id === turnover.propertyId);
                   const daysVacant = getDaysVacant(turnover.moveOutDate);
                   const completedTasks = turnover.tasks.filter(t => t.completed).length;
                   const progress = (completedTasks / turnover.tasks.length) * 100;
                   const isOverBudget = turnover.expenses > turnover.budget;

                   return (
                     <div key={turnover.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition group cursor-pointer">
                        <div className="flex justify-between items-start mb-2">
                           <div>
                             <h4 className="font-bold text-gray-800 text-sm">Unit {turnover.unitId}</h4>
                             <p className="text-xs text-gray-500">{property?.name}</p>
                           </div>
                           <button className="text-gray-400 hover:text-gray-600">
                             <MoreHorizontal className="w-4 h-4" />
                           </button>
                        </div>

                        <div className="flex items-center gap-4 text-xs text-gray-500 mb-3 bg-gray-50 p-2 rounded">
                           <div className="flex items-center gap-1">
                             <Clock className={`w-3 h-3 ${daysVacant > 14 ? 'text-red-500' : 'text-gray-400'}`} />
                             <span className={daysVacant > 14 ? 'text-red-600 font-bold' : ''}>
                               {daysVacant} Days Vacant
                             </span>
                           </div>
                           <div className="flex items-center gap-1">
                             <DollarSign className={`w-3 h-3 ${isOverBudget ? 'text-red-500' : 'text-gray-400'}`} />
                             <span className={isOverBudget ? 'text-red-600 font-bold' : ''}>
                               ${turnover.expenses} / ${turnover.budget}
                             </span>
                           </div>
                        </div>

                        {/* Tasks Progress */}
                        <div className="mb-3">
                           <div className="flex justify-between text-[10px] text-gray-500 mb-1 uppercase tracking-wide font-bold">
                             <span>Checklist</span>
                             <span>{completedTasks}/{turnover.tasks.length}</span>
                           </div>
                           <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                             <div className="h-full bg-indigo-500 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
                           </div>
                        </div>

                        {/* Task List Preview */}
                        <div className="space-y-1 mb-3">
                           {turnover.tasks.slice(0, 2).map(task => (
                             <div key={task.id} className="flex items-center gap-2 text-xs text-gray-600">
                               {task.completed ? (
                                 <CheckCircle className="w-3 h-3 text-green-500" />
                               ) : (
                                 <Circle className="w-3 h-3 text-gray-300" />
                               )}
                               <span className={task.completed ? 'line-through text-gray-400' : ''}>{task.name}</span>
                             </div>
                           ))}
                           {turnover.tasks.length > 2 && (
                             <div className="text-[10px] text-gray-400 pl-5">+ {turnover.tasks.length - 2} more tasks</div>
                           )}
                        </div>

                        <div className="pt-2 border-t border-gray-100 flex justify-between items-center text-xs">
                           <span className="text-gray-400">Target: {new Date(turnover.projectedReadyDate).toLocaleDateString()}</span>
                           <button className="text-indigo-600 font-medium hover:underline flex items-center gap-1">
                             View <ArrowRight className="w-3 h-3" />
                           </button>
                        </div>
                     </div>
                   );
                 })}
                 
                 {items.length === 0 && (
                   <div className="flex-1 flex flex-col items-center justify-center text-gray-400 bg-white/50 rounded-lg border border-dashed border-gray-200 min-h-[150px]">
                      <Home className="w-6 h-6 mb-2 opacity-20" />
                      <span className="text-xs">No units</span>
                   </div>
                 )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};