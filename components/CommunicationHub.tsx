import React, { useState } from 'react';
import { Announcement, Property } from '../types';
import { 
  Megaphone, 
  Send, 
  Building, 
  Mail, 
  MessageSquare, 
  Bell, 
  Users,
  CheckCircle,
  AlertTriangle,
  Clock,
  Plus,
  Sparkles,
  Loader2
} from 'lucide-react';
import { generateDraftWithAI } from '../services/aiService';

interface CommunicationHubProps {
  announcements: Announcement[];
  properties: Property[];
  onCreateAnnouncement: (announcement: Announcement) => void;
}

export const CommunicationHub: React.FC<CommunicationHubProps> = ({ 
  announcements, 
  properties, 
  onCreateAnnouncement 
}) => {
  const [isComposing, setIsComposing] = useState(false);
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [targetProperty, setTargetProperty] = useState('all');
  const [priority, setPriority] = useState<'Normal' | 'Urgent'>('Normal');
  const [isDrafting, setIsDrafting] = useState(false);
  const [selectedChannels, setSelectedChannels] = useState<{email: boolean, sms: boolean, push: boolean}>({
    email: true,
    sms: false,
    push: true
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const channels: ('email' | 'sms' | 'push')[] = [];
    if (selectedChannels.email) channels.push('email');
    if (selectedChannels.sms) channels.push('sms');
    if (selectedChannels.push) channels.push('push');

    const newAnnouncement: Announcement = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      message,
      propertyId: targetProperty,
      priority,
      date: new Date().toISOString(),
      sender: 'Me', // Mock sender
      channels
    };

    onCreateAnnouncement(newAnnouncement);
    setIsComposing(false);
    // Reset Form
    setTitle('');
    setMessage('');
    setPriority('Normal');
  };

  const handleAIDraft = async () => {
    if (!title && !message) {
      alert("Please enter at least a rough subject (e.g., 'Pool Closed') to generate a draft.");
      return;
    }
    
    setIsDrafting(true);
    const audienceName = targetProperty === 'all' ? 'All Residents' : properties.find(p => p.id === targetProperty)?.name || 'Residents';
    
    const result = await generateDraftWithAI(title || "General Announcement", audienceName, priority === 'Urgent' ? 'Urgent' : 'Professional');
    
    if (result) {
      setTitle(result.subject);
      setMessage(result.content);
    }
    setIsDrafting(false);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fadeIn h-full flex flex-col">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Communication Hub</h2>
          <p className="text-gray-500">Broadcast announcements to tenants across your portfolio.</p>
        </div>
        <button 
          onClick={() => setIsComposing(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-bold shadow-lg shadow-indigo-200 transition flex items-center gap-2"
        >
          <Megaphone className="w-5 h-5" /> New Broadcast
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
        
        {/* Left Column: Stats & Channels */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
             <h3 className="font-bold text-gray-800 mb-4">Engagement Stats</h3>
             <div className="space-y-4">
                <div className="flex justify-between items-center">
                   <div className="flex items-center gap-2 text-sm text-gray-600">
                     <Mail className="w-4 h-4" /> Email Open Rate
                   </div>
                   <span className="font-bold text-gray-800">68%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                   <div className="bg-blue-500 h-2 rounded-full" style={{ width: '68%' }}></div>
                </div>

                <div className="flex justify-between items-center pt-2">
                   <div className="flex items-center gap-2 text-sm text-gray-600">
                     <MessageSquare className="w-4 h-4" /> SMS Click Rate
                   </div>
                   <span className="font-bold text-gray-800">92%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                   <div className="bg-green-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                </div>
             </div>
          </div>

          <div className="bg-indigo-900 text-white p-6 rounded-xl shadow-lg relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -translate-y-16 translate-x-16"></div>
             <h3 className="font-bold text-lg mb-2">Pro Tip</h3>
             <p className="text-indigo-200 text-sm">
               Urgent announcements sent via SMS have a 5x faster read time than email. Use strictly for emergencies.
             </p>
          </div>
        </div>

        {/* Right Column: History List */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
          <div className="p-5 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
             <h3 className="font-bold text-gray-800 flex items-center gap-2">
               <Clock className="w-5 h-5 text-gray-500" /> Broadcast History
             </h3>
             <div className="flex gap-2">
               <span className="text-xs bg-white border border-gray-200 px-2 py-1 rounded text-gray-500">{announcements.length} Sent</span>
             </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
             {announcements.map(announcement => (
               <div key={announcement.id} className="border border-gray-100 rounded-lg p-4 hover:bg-gray-50 transition group">
                  <div className="flex justify-between items-start mb-2">
                     <div className="flex items-center gap-2">
                        {announcement.priority === 'Urgent' && (
                          <span className="bg-red-100 text-red-600 text-[10px] font-bold px-2 py-0.5 rounded uppercase flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3" /> Urgent
                          </span>
                        )}
                        <h4 className="font-bold text-gray-800">{announcement.title}</h4>
                     </div>
                     <span className="text-xs text-gray-400">
                       {new Date(announcement.date).toLocaleDateString()}
                     </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{announcement.message}</p>
                  
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                     <div className="flex items-center gap-3 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <Building className="w-3 h-3" /> 
                          {announcement.propertyId === 'all' ? 'All Properties' : properties.find(p => p.id === announcement.propertyId)?.name}
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" /> {announcement.sender}
                        </span>
                     </div>
                     <div className="flex gap-2">
                        {announcement.channels.map(c => (
                          <span key={c} className="text-[10px] uppercase font-bold bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded">
                            {c}
                          </span>
                        ))}
                     </div>
                  </div>
               </div>
             ))}
          </div>
        </div>

      </div>

      {/* Compose Modal */}
      {isComposing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
           <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden">
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                 <h3 className="font-bold text-gray-800 text-lg flex items-center gap-2">
                   <Megaphone className="w-5 h-5 text-indigo-600" /> New Broadcast
                 </h3>
                 <button onClick={() => setIsComposing(false)} className="text-gray-400 hover:text-gray-600">
                   <Plus className="w-6 h-6 rotate-45" />
                 </button>
              </div>
              
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                 <div>
                   <label className="block text-sm font-bold text-gray-700 mb-1">
                     Subject / Topic
                     <span className="text-xs font-normal text-gray-400 ml-1">(Required for AI)</span>
                   </label>
                   <input 
                     type="text" 
                     value={title}
                     onChange={(e) => setTitle(e.target.value)}
                     className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                     placeholder="e.g. Pool Maintenance Closure"
                     required
                   />
                 </div>
                 
                 <div>
                   <label className="block text-sm font-bold text-gray-700 mb-1">Audience</label>
                   <select 
                     value={targetProperty} 
                     onChange={(e) => setTargetProperty(e.target.value)}
                     className="w-full border border-gray-300 rounded-lg p-2.5 text-sm bg-white"
                   >
                     <option value="all">All Properties & Tenants</option>
                     {properties.map(p => (
                       <option key={p.id} value={p.id}>{p.name} Only</option>
                     ))}
                   </select>
                 </div>

                 <div className="relative">
                   <label className="block text-sm font-bold text-gray-700 mb-1 flex justify-between">
                     Message
                     <button 
                       type="button" 
                       onClick={handleAIDraft}
                       disabled={isDrafting}
                       className="text-xs flex items-center gap-1 text-indigo-600 hover:text-indigo-800 font-bold disabled:opacity-50"
                     >
                       {isDrafting ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                       Draft with AI
                     </button>
                   </label>
                   <textarea 
                     value={message}
                     onChange={(e) => setMessage(e.target.value)}
                     className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none h-32"
                     placeholder="Type your announcement or use AI to generate a draft..."
                     required
                   />
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div>
                       <label className="block text-sm font-bold text-gray-700 mb-2">Priority</label>
                       <div className="flex gap-2">
                          <button 
                            type="button"
                            onClick={() => setPriority('Normal')}
                            className={`flex-1 py-2 text-xs font-bold rounded-lg border transition ${
                              priority === 'Normal' ? 'bg-blue-50 border-blue-200 text-blue-600' : 'bg-white border-gray-200 text-gray-500'
                            }`}
                          >
                            Normal
                          </button>
                          <button 
                            type="button"
                            onClick={() => setPriority('Urgent')}
                            className={`flex-1 py-2 text-xs font-bold rounded-lg border transition ${
                              priority === 'Urgent' ? 'bg-red-50 border-red-200 text-red-600' : 'bg-white border-gray-200 text-gray-500'
                            }`}
                          >
                            Urgent
                          </button>
                       </div>
                    </div>
                    <div>
                       <label className="block text-sm font-bold text-gray-700 mb-2">Channels</label>
                       <div className="flex gap-2">
                          <button 
                             type="button"
                             onClick={() => setSelectedChannels(s => ({...s, email: !s.email}))}
                             className={`p-2 rounded-lg border transition ${selectedChannels.email ? 'bg-indigo-50 border-indigo-200 text-indigo-600' : 'bg-white border-gray-200 text-gray-400'}`}
                          >
                            <Mail className="w-4 h-4" />
                          </button>
                          <button 
                             type="button"
                             onClick={() => setSelectedChannels(s => ({...s, sms: !s.sms}))}
                             className={`p-2 rounded-lg border transition ${selectedChannels.sms ? 'bg-indigo-50 border-indigo-200 text-indigo-600' : 'bg-white border-gray-200 text-gray-400'}`}
                          >
                            <MessageSquare className="w-4 h-4" />
                          </button>
                          <button 
                             type="button"
                             onClick={() => setSelectedChannels(s => ({...s, push: !s.push}))}
                             className={`p-2 rounded-lg border transition ${selectedChannels.push ? 'bg-indigo-50 border-indigo-200 text-indigo-600' : 'bg-white border-gray-200 text-gray-400'}`}
                          >
                            <Bell className="w-4 h-4" />
                          </button>
                       </div>
                    </div>
                 </div>

                 <button 
                   type="submit"
                   className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-bold shadow-lg transition flex items-center justify-center gap-2 mt-4"
                 >
                   <Send className="w-4 h-4" /> Send Broadcast
                 </button>
              </form>
           </div>
        </div>
      )}

    </div>
  );
};