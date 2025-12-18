import React, { useState, useEffect } from 'react';
import { Conversation, Message, Property, Ticket } from '../types';
import { 
  Search, 
  Send, 
  Paperclip, 
  MoreVertical, 
  Phone, 
  Video, 
  Info,
  CheckCircle,
  Clock,
  AlertCircle,
  Plus,
  Sparkles,
  Loader2
} from 'lucide-react';
import { generateSmartReplies } from '../services/aiService';

interface MessageCenterProps {
  conversations: Conversation[];
  initialMessages: Message[];
  properties: Property[];
  tickets: Ticket[];
  onSendMessage: (conversationId: string, text: string) => void;
  onCreateTicket: (ticket: any) => void;
}

export const MessageCenter: React.FC<MessageCenterProps> = ({ 
  conversations, 
  initialMessages, 
  properties, 
  tickets,
  onSendMessage,
  onCreateTicket
}) => {
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>(conversations[0]?.id || null);
  const [messageText, setMessageText] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [smartReplies, setSmartReplies] = useState<string[]>([]);
  const [loadingReplies, setLoadingReplies] = useState(false);

  const selectedConversation = conversations.find(c => c.id === selectedConversationId);
  
  // Filter active conversation messages
  const activeMessages = messages.filter(m => m.conversationId === selectedConversationId);

  // Context Data
  const contextProperty = selectedConversation?.propertyId ? properties.find(p => p.id === selectedConversation?.propertyId) : null;
  const contextTickets = selectedConversation?.unitId ? tickets.filter(t => t.unitId === selectedConversation?.unitId && t.propertyId === selectedConversation.propertyId) : [];

  // Fetch Smart Replies when last message changes
  useEffect(() => {
    if (activeMessages.length > 0) {
      const lastMessage = activeMessages[activeMessages.length - 1];
      // Only generate suggestions if the last message wasn't from me (manager)
      if (lastMessage.senderId !== 'manager') {
        setLoadingReplies(true);
        generateSmartReplies(lastMessage.text, 'Manager')
          .then(replies => {
            setSmartReplies(replies);
            setLoadingReplies(false);
          });
      } else {
        setSmartReplies([]);
      }
    }
  }, [selectedConversationId, messages]); // Depend on messages updating

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(messageText);
  };

  const sendMessage = (text: string) => {
    if (!text.trim() || !selectedConversationId) return;

    const newMessage: Message = {
      id: Math.random().toString(36).substr(2, 9),
      conversationId: selectedConversationId,
      senderId: 'manager',
      text: text,
      timestamp: new Date(),
      isRead: true
    };

    setMessages([...messages, newMessage]);
    onSendMessage(selectedConversationId, text);
    setMessageText('');
    setSmartReplies([]); // Clear suggestions after sending
  };

  const filteredConversations = conversations.filter(c => 
    c.userName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto h-[calc(100vh-140px)] animate-fadeIn flex gap-6">
      
      {/* Sidebar List */}
      <div className="w-80 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col overflow-hidden shrink-0">
         <div className="p-4 border-b border-gray-100">
            <h2 className="text-lg font-bold text-gray-800 mb-3">Messages</h2>
            <div className="relative">
               <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
               <input 
                 type="text" 
                 placeholder="Search people..." 
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
                 className="w-full pl-9 pr-3 py-2 bg-gray-50 border-transparent rounded-lg text-sm focus:bg-white focus:ring-2 focus:ring-indigo-500 transition"
               />
            </div>
         </div>

         <div className="flex-1 overflow-y-auto">
            {filteredConversations.map(conv => (
              <div 
                key={conv.id}
                onClick={() => setSelectedConversationId(conv.id)}
                className={`p-4 border-b border-gray-50 cursor-pointer hover:bg-gray-50 transition flex gap-3 ${
                  selectedConversationId === conv.id ? 'bg-indigo-50/50 border-l-4 border-l-indigo-600' : 'border-l-4 border-l-transparent'
                }`}
              >
                 <div className="relative">
                    <img src={conv.userAvatar} alt={conv.userName} className="w-10 h-10 rounded-full object-cover" />
                    {conv.unreadCount > 0 && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white flex items-center justify-center text-[9px] text-white font-bold">
                        {conv.unreadCount}
                      </span>
                    )}
                 </div>
                 <div className="flex-1 overflow-hidden">
                    <div className="flex justify-between items-baseline mb-1">
                       <h4 className={`text-sm font-bold truncate ${conv.unreadCount > 0 ? 'text-gray-900' : 'text-gray-700'}`}>
                         {conv.userName}
                       </h4>
                       <span className="text-[10px] text-gray-400 shrink-0">
                         {new Date(conv.lastMessageTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                       </span>
                    </div>
                    <p className={`text-xs truncate ${conv.unreadCount > 0 ? 'text-indigo-600 font-medium' : 'text-gray-500'}`}>
                      {conv.lastMessage}
                    </p>
                 </div>
              </div>
            ))}
         </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col overflow-hidden">
         
         {/* Chat Header */}
         {selectedConversation ? (
           <>
             <div className="h-16 border-b border-gray-100 flex justify-between items-center px-6 bg-gray-50/30">
                <div className="flex items-center gap-3">
                   <img src={selectedConversation.userAvatar} alt="User" className="w-10 h-10 rounded-full" />
                   <div>
                      <h3 className="font-bold text-gray-800">{selectedConversation.userName}</h3>
                      <p className="text-xs text-gray-500">{selectedConversation.userRole} • {contextProperty?.name}</p>
                   </div>
                </div>
                <div className="flex items-center gap-2">
                   <button className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition">
                     <Phone className="w-5 h-5" />
                   </button>
                   <button className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition">
                     <Video className="w-5 h-5" />
                   </button>
                   <div className="w-px h-6 bg-gray-200 mx-1"></div>
                   <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition">
                     <Info className="w-5 h-5" />
                   </button>
                </div>
             </div>

             {/* Messages */}
             <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50/30">
                {activeMessages.map(msg => {
                  const isMe = msg.senderId === 'manager';
                  return (
                    <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                       <div className={`max-w-[70%] rounded-2xl px-4 py-3 text-sm shadow-sm ${
                         isMe ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-white text-gray-700 border border-gray-200 rounded-tl-none'
                       }`}>
                          {msg.text}
                          <div className={`text-[10px] mt-1 text-right ${isMe ? 'text-indigo-200' : 'text-gray-400'}`}>
                            {new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                          </div>
                       </div>
                    </div>
                  );
                })}
             </div>

             {/* Smart Replies */}
             {smartReplies.length > 0 && !loadingReplies && (
               <div className="px-6 py-2 bg-white flex gap-2 overflow-x-auto">
                 <Sparkles className="w-4 h-4 text-indigo-400 shrink-0 mt-1.5" />
                 {smartReplies.map((reply, i) => (
                   <button 
                     key={i}
                     onClick={() => setMessageText(reply)}
                     className="whitespace-nowrap px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-medium rounded-full hover:bg-indigo-100 transition border border-indigo-100"
                   >
                     {reply}
                   </button>
                 ))}
               </div>
             )}
             
             {loadingReplies && (
                <div className="px-6 py-2 bg-white flex items-center gap-2 text-xs text-gray-400 italic">
                   <Loader2 className="w-3 h-3 animate-spin" /> Generating suggestions...
                </div>
             )}

             {/* Input */}
             <div className="p-4 border-t border-gray-100 bg-white">
                <form onSubmit={handleSend} className="flex gap-2">
                   <button type="button" className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition">
                     <Paperclip className="w-5 h-5" />
                   </button>
                   <input 
                     type="text" 
                     value={messageText}
                     onChange={(e) => setMessageText(e.target.value)}
                     className="flex-1 bg-gray-100 border-transparent rounded-full px-4 text-sm focus:bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                     placeholder="Type a message..."
                   />
                   <button type="submit" disabled={!messageText.trim()} className="bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-full shadow-lg transition transform hover:scale-105 disabled:opacity-50 disabled:scale-100">
                     <Send className="w-5 h-5" />
                   </button>
                </form>
             </div>
           </>
         ) : (
           <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <Send className="w-8 h-8 text-gray-300 ml-1" />
              </div>
              <p>Select a conversation to start chatting.</p>
           </div>
         )}
      </div>

      {/* Context Sidebar (Right) */}
      {selectedConversation && selectedConversation.userRole === 'Tenant' && (
        <div className="w-72 bg-white rounded-xl shadow-sm border border-gray-100 overflow-y-auto hidden xl:block shrink-0">
           <div className="p-6 border-b border-gray-100 text-center">
              <img src={selectedConversation.userAvatar} alt="" className="w-20 h-20 rounded-full mx-auto mb-3 object-cover border-4 border-gray-50" />
              <h3 className="font-bold text-gray-900 text-lg">{selectedConversation.userName}</h3>
              <p className="text-gray-500 text-sm">Tenant • Unit {selectedConversation.unitId}</p>
           </div>

           <div className="p-4 space-y-6">
              
              {/* Rent Status */}
              <div>
                 <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Rent Status</h4>
                 <div className="bg-green-50 border border-green-100 rounded-lg p-3 flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <div>
                       <p className="text-sm font-bold text-green-800">Paid</p>
                       <p className="text-xs text-green-600">Current Balance: $0.00</p>
                    </div>
                 </div>
              </div>

              {/* Active Tickets */}
              <div>
                 <div className="flex justify-between items-center mb-2">
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Active Tickets</h4>
                    <button 
                      onClick={() => onCreateTicket({ 
                        tenantName: selectedConversation.userName,
                        propertyId: selectedConversation.propertyId,
                        unitId: selectedConversation.unitId
                      })}
                      className="text-[10px] font-bold text-indigo-600 hover:bg-indigo-50 px-2 py-1 rounded transition"
                    >
                      + Create
                    </button>
                 </div>
                 
                 <div className="space-y-2">
                    {contextTickets.length > 0 ? contextTickets.map(t => (
                      <div key={t.id} className="bg-white border border-gray-200 rounded-lg p-2.5 text-xs shadow-sm">
                         <div className="flex justify-between mb-1">
                            <span className={`px-1.5 py-0.5 rounded font-bold uppercase text-[9px] ${
                               t.priority === 'High' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'
                            }`}>{t.priority}</span>
                            <span className="text-gray-400">#{t.id}</span>
                         </div>
                         <p className="font-medium text-gray-800 line-clamp-1">{t.title}</p>
                         <p className="text-gray-500 mt-1">{t.status}</p>
                      </div>
                    )) : (
                      <p className="text-xs text-gray-400 italic">No active tickets.</p>
                    )}
                 </div>
              </div>

              {/* Quick Actions */}
              <div>
                 <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Actions</h4>
                 <div className="space-y-2">
                    <button className="w-full text-left text-sm text-gray-600 hover:bg-gray-50 p-2 rounded transition flex items-center gap-2">
                       <Clock className="w-4 h-4" /> View Lease History
                    </button>
                    <button className="w-full text-left text-sm text-gray-600 hover:bg-gray-50 p-2 rounded transition flex items-center gap-2">
                       <AlertCircle className="w-4 h-4" /> Log Violation
                    </button>
                 </div>
              </div>

           </div>
        </div>
      )}

    </div>
  );
};