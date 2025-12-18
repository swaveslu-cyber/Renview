
import React, { useState } from 'react';
import { Ticket, TicketStatus } from '../types';
import { MoreHorizontal, Wrench, ChevronRight, Clock, User, AlertCircle } from 'lucide-react';

interface MaintenanceBoardProps {
  tickets: Ticket[];
  onUpdateStatus: (ticketId: string, status: TicketStatus) => void;
  onTicketClick?: (ticket: Ticket) => void;
}

const COLUMNS: { id: TicketStatus; title: string; color: string; bg: string }[] = [
  { id: 'New', title: 'New Requests', color: 'border-t-blue-500', bg: 'bg-blue-50/50' },
  { id: 'Assigned', title: 'Assigned', color: 'border-t-yellow-500', bg: 'bg-yellow-50/50' },
  { id: 'In Progress', title: 'In Progress', color: 'border-t-purple-500', bg: 'bg-purple-50/50' },
  { id: 'Completed', title: 'Completed', color: 'border-t-green-500', bg: 'bg-green-50/50' },
];

export const MaintenanceBoard: React.FC<MaintenanceBoardProps> = ({ tickets, onUpdateStatus, onTicketClick }) => {
  const [draggedTicketId, setDraggedTicketId] = useState<string | null>(null);
  const [dragOverColumn, setDragOverColumn] = useState<TicketStatus | null>(null);

  const handleDragStart = (e: React.DragEvent, ticketId: string) => {
    setDraggedTicketId(ticketId);
    e.dataTransfer.effectAllowed = "move";
    // Optional: Set a custom drag image here if desired
  };

  const handleDragOver = (e: React.DragEvent, status: TicketStatus) => {
    e.preventDefault(); // Necessary to allow dropping
    if (dragOverColumn !== status) {
      setDragOverColumn(status);
    }
  };

  const handleDragLeave = () => {
    setDragOverColumn(null);
  };

  const handleDrop = (e: React.DragEvent, status: TicketStatus) => {
    e.preventDefault();
    setDragOverColumn(null);
    if (draggedTicketId) {
      onUpdateStatus(draggedTicketId, status);
      setDraggedTicketId(null);
    }
  };

  return (
    <div className="h-full overflow-x-auto pb-4 animate-fadeIn">
      <div className="flex gap-6 min-w-[1200px] h-full">
        {COLUMNS.map((col) => {
          const colTickets = tickets.filter(t => t.status === col.id);
          
          return (
            <div 
              key={col.id} 
              className={`flex-1 flex flex-col min-w-[300px] h-full rounded-xl transition-all duration-200 border border-transparent ${
                dragOverColumn === col.id ? 'bg-indigo-50 border-indigo-200 shadow-inner' : 'bg-gray-50/50'
              }`}
              onDragOver={(e) => handleDragOver(e, col.id)}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e, col.id)}
            >
              {/* Column Header */}
              <div className={`flex items-center justify-between mb-2 p-4 bg-white rounded-xl border-t-4 shadow-sm border-x border-b border-gray-100 ${col.color}`}>
                <h3 className="font-bold text-gray-700 flex items-center gap-2">
                  {col.title}
                  <span className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full border border-gray-200">
                    {colTickets.length}
                  </span>
                </h3>
              </div>

              {/* Column Body */}
              <div className="flex-1 p-2 flex flex-col gap-3 overflow-y-auto">
                {colTickets.map((ticket) => (
                    <TicketCard 
                      key={ticket.id} 
                      ticket={ticket} 
                      onDragStart={(e) => handleDragStart(e, ticket.id)}
                      onClick={() => onTicketClick && onTicketClick(ticket)}
                    />
                  ))}
                  
                  {colTickets.length === 0 && (
                    <div className="flex-1 flex flex-col items-center justify-center text-gray-400 border-2 border-dashed border-gray-200 rounded-xl m-2 bg-gray-50/50 min-h-[100px]">
                      <span className="text-xs font-medium">Drop items here</span>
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

const TicketCard: React.FC<{ 
  ticket: Ticket; 
  onDragStart: (e: React.DragEvent) => void; 
  onClick: () => void 
}> = ({ ticket, onDragStart, onClick }) => {
  
  const priorityColor = 
    ticket.priority === 'Emergency' ? 'bg-red-100 text-red-700 border-red-200' :
    ticket.priority === 'High' ? 'bg-orange-100 text-orange-700 border-orange-200' :
    ticket.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700 border-yellow-200' :
    'bg-blue-50 text-blue-700 border-blue-200';

  return (
    <div 
      draggable
      onDragStart={onDragStart}
      onClick={onClick}
      className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 hover:shadow-md hover:border-indigo-300 transition-all duration-200 cursor-grab active:cursor-grabbing relative group"
    >
      <div className="flex justify-between items-start mb-2">
        <span className={`text-[10px] px-2 py-0.5 rounded-full border ${priorityColor} font-bold uppercase tracking-wide`}>
          {ticket.priority}
        </span>
        <button className="text-gray-300 hover:text-gray-600">
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>
      
      <h4 className="font-bold text-gray-800 text-sm mb-1 leading-tight line-clamp-2">{ticket.title}</h4>
      <p className="text-xs text-gray-500 line-clamp-2 mb-3">{ticket.description}</p>
      
      <div className="flex flex-wrap gap-2 mb-3">
         <span className="text-[10px] bg-gray-50 border border-gray-100 px-1.5 py-0.5 rounded text-gray-600 flex items-center gap-1 font-medium">
            <Wrench className="w-3 h-3" /> {ticket.category}
         </span>
         {ticket.unitId && (
           <span className="text-[10px] bg-gray-50 border border-gray-100 px-1.5 py-0.5 rounded text-gray-600 font-medium">
             Unit {ticket.unitId}
           </span>
         )}
      </div>

      {ticket.aiAnalysis && (
        <div className="mb-3 bg-indigo-50/50 p-2 rounded border border-indigo-100/50 text-[10px] text-indigo-800 leading-snug flex gap-2 items-start">
          <div className="mt-0.5"><AlertCircle className="w-3 h-3 text-indigo-500" /></div>
          <span>{ticket.aiAnalysis.suggestedAction.substring(0, 65)}...</span>
        </div>
      )}

      <div className="flex items-center justify-between pt-3 border-t border-gray-50 mt-1">
         <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 text-white text-[9px] flex items-center justify-center font-bold ring-2 ring-white shadow-sm">
               {ticket.tenantName.charAt(0)}
            </div>
            <span className="text-[10px] text-gray-400 font-medium flex items-center gap-1">
               <Clock className="w-3 h-3" />
               {new Date(ticket.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
            </span>
         </div>
         
         {ticket.assignedTo && (
            <div className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-[9px] font-bold" title={`Assigned to ${ticket.assignedTo}`}>
               {ticket.assignedTo.charAt(0)}
            </div>
         )}
      </div>
    </div>
  );
};
