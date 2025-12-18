import React, { useState, useMemo } from 'react';
import { Ticket, Document, Payment, CalendarEvent } from '../types';
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon, 
  Clock, 
  FileText, 
  DollarSign, 
  Wrench,
  AlertCircle
} from 'lucide-react';

interface SmartCalendarProps {
  tickets: Ticket[];
  documents: Document[];
  payments: Payment[];
}

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

export const SmartCalendar: React.FC<SmartCalendarProps> = ({ tickets, documents, payments }) => {
  const [currentDate, setCurrentDate] = useState(new Date(2023, 10, 1)); // Mock current date: Nov 2023
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date(2023, 10, 1));

  // Transform raw data into CalendarEvents
  const events = useMemo(() => {
    const list: CalendarEvent[] = [];

    // 1. Maintenance Visits
    tickets.forEach(t => {
      if (t.scheduledDate) {
        list.push({
          id: `t-${t.id}`,
          title: `Visit: ${t.title}`,
          date: t.scheduledDate,
          type: 'Maintenance',
          status: t.priority === 'Emergency' ? 'Urgent' : 'Upcoming',
          description: `Unit ${t.unitId} • ${t.assignedTo || 'Unassigned'}`,
          relatedId: t.id
        });
      }
    });

    // 2. Lease Expirations
    documents.forEach(d => {
      if (d.expiryDate && d.category === 'Lease') {
        list.push({
          id: `d-${d.id}`,
          title: `Lease Expires: ${d.title}`,
          date: d.expiryDate,
          type: 'Lease',
          status: 'Urgent',
          description: 'Renewal action required'
        });
      }
    });

    // 3. Rent Due (Mock: 1st of Current Month)
    list.push({
      id: 'rent-due-nov',
      title: 'Rent Due Date',
      date: '2023-11-01T09:00:00Z',
      type: 'Payment',
      status: 'Upcoming',
      description: 'Collect monthly rent'
    });

    return list;
  }, [tickets, documents]);

  // Calendar Logic
  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay(); // 0 = Sun
  
  const days = [];
  // Empty slots for previous month
  for (let i = 0; i < firstDayOfMonth; i++) {
    days.push(null);
  }
  // Days of current month
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(new Date(currentDate.getFullYear(), currentDate.getMonth(), i));
  }

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const isSameDay = (d1: Date, d2: Date) => {
    return d1.getDate() === d2.getDate() && 
           d1.getMonth() === d2.getMonth() && 
           d1.getFullYear() === d2.getFullYear();
  };

  const getEventsForDay = (date: Date) => {
    return events.filter(e => {
      const eDate = new Date(e.date);
      return isSameDay(eDate, date);
    });
  };

  const selectedDayEvents = selectedDate ? getEventsForDay(selectedDate) : [];

  return (
    <div className="flex flex-col lg:flex-row h-full gap-6 animate-fadeIn max-w-7xl mx-auto p-2">
      
      {/* Calendar Grid */}
      <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="p-6 flex items-center justify-between border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <CalendarIcon className="w-6 h-6 text-indigo-600" />
            {MONTH_NAMES[currentDate.getMonth()]} {currentDate.getFullYear()}
          </h2>
          <div className="flex gap-2">
            <button onClick={handlePrevMonth} className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={() => setCurrentDate(new Date())} className="px-3 py-1 text-sm font-medium text-indigo-600 hover:bg-indigo-50 rounded-lg transition">
              Today
            </button>
            <button onClick={handleNextMonth} className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Days Header */}
        <div className="grid grid-cols-7 bg-gray-50 border-b border-gray-100">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
            <div key={d} className="py-3 text-center text-xs font-bold text-gray-400 uppercase tracking-wider">
              {d}
            </div>
          ))}
        </div>

        {/* Grid Body */}
        <div className="grid grid-cols-7 flex-1 auto-rows-fr bg-gray-200 gap-px">
          {days.map((date, idx) => {
            if (!date) return <div key={`empty-${idx}`} className="bg-white min-h-[100px]" />;
            
            const dayEvents = getEventsForDay(date);
            const isSelected = selectedDate && isSameDay(date, selectedDate);
            const isToday = isSameDay(date, new Date());

            return (
              <div 
                key={date.toISOString()} 
                onClick={() => setSelectedDate(date)}
                className={`bg-white min-h-[100px] p-2 cursor-pointer transition relative group hover:bg-gray-50 ${
                  isSelected ? 'bg-indigo-50/30' : ''
                }`}
              >
                <div className="flex justify-between items-start">
                   <span className={`text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full ${
                     isToday ? 'bg-indigo-600 text-white' : 'text-gray-700'
                   }`}>
                     {date.getDate()}
                   </span>
                   {dayEvents.length > 0 && (
                     <span className="text-[10px] bg-gray-100 text-gray-600 px-1.5 rounded-full font-bold">
                       {dayEvents.length}
                     </span>
                   )}
                </div>

                <div className="mt-2 space-y-1">
                  {dayEvents.slice(0, 3).map(event => (
                    <div 
                      key={event.id}
                      className={`text-[10px] px-1.5 py-0.5 rounded truncate font-medium flex items-center gap-1 ${
                        event.type === 'Maintenance' ? 'bg-blue-100 text-blue-700' :
                        event.type === 'Lease' ? 'bg-orange-100 text-orange-700' :
                        event.type === 'Payment' ? 'bg-green-100 text-green-700' : 'bg-gray-100'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        event.type === 'Maintenance' ? 'bg-blue-500' :
                        event.type === 'Lease' ? 'bg-orange-500' : 'bg-green-500'
                      }`}></span>
                      {event.title}
                    </div>
                  ))}
                  {dayEvents.length > 3 && (
                    <div className="text-[10px] text-gray-400 pl-1">
                      + {dayEvents.length - 3} more
                    </div>
                  )}
                </div>

                {isSelected && (
                  <div className="absolute inset-0 border-2 border-indigo-600 pointer-events-none z-10"></div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Side Panel: Selected Day */}
      <div className="w-full lg:w-80 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col">
        <div className="p-6 border-b border-gray-100 bg-gray-50/50">
          <h3 className="text-lg font-bold text-gray-800">
            {selectedDate ? selectedDate.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' }) : 'Select a date'}
          </h3>
          <p className="text-gray-500 text-sm mt-1">
            {selectedDayEvents.length} Events scheduled
          </p>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {selectedDayEvents.length > 0 ? (
            selectedDayEvents.map(event => (
              <div key={event.id} className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm hover:shadow-md transition group">
                <div className="flex items-start justify-between mb-2">
                   <div className={`p-2 rounded-lg ${
                      event.type === 'Maintenance' ? 'bg-blue-50 text-blue-600' :
                      event.type === 'Lease' ? 'bg-orange-50 text-orange-600' :
                      'bg-green-50 text-green-600'
                   }`}>
                      {event.type === 'Maintenance' ? <Wrench className="w-4 h-4" /> :
                       event.type === 'Lease' ? <FileText className="w-4 h-4" /> :
                       <DollarSign className="w-4 h-4" />}
                   </div>
                   <span className={`text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded ${
                      event.status === 'Urgent' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600'
                   }`}>
                     {event.status}
                   </span>
                </div>
                <h4 className="font-bold text-gray-800 text-sm mb-1">{event.title}</h4>
                <p className="text-xs text-gray-500 mb-3">{event.description}</p>
                <div className="flex items-center gap-2 text-xs text-gray-400 pt-3 border-t border-gray-50">
                   <Clock className="w-3 h-3" />
                   {new Date(event.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
               <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-3">
                 <CalendarIcon className="w-6 h-6 text-gray-300" />
               </div>
               <p className="text-gray-500 text-sm">No events for this day.</p>
               <button className="mt-4 text-indigo-600 text-xs font-bold uppercase tracking-wide hover:underline">
                 + Add Reminder
               </button>
            </div>
          )}
        </div>
      </div>

    </div>
  );
};