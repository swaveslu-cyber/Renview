import React, { useState } from 'react';
import { Integration } from '../types';
import { 
  CheckCircle, 
  XCircle, 
  Key, 
  RefreshCw,
  CreditCard,
  MessageSquare,
  Lock,
  Mail,
  Home,
  BookOpen,
  Settings
} from 'lucide-react';

interface IntegrationsProps {
  integrations: Integration[];
}

export const Integrations: React.FC<IntegrationsProps> = ({ integrations: initialIntegrations }) => {
  const [integrations, setIntegrations] = useState<Integration[]>(initialIntegrations);
  const [apiKey, setApiKey] = useState('pk_live_51MzQ2...');
  const [showKey, setShowKey] = useState(false);

  const toggleConnection = (id: string) => {
    setIntegrations(integrations.map(int => 
      int.id === id ? { ...int, status: int.status === 'Connected' ? 'Disconnected' : 'Connected' } : int
    ));
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'book': return <BookOpen className="w-6 h-6 text-green-600" />;
      case 'credit-card': return <CreditCard className="w-6 h-6 text-indigo-600" />;
      case 'slack': return <MessageSquare className="w-6 h-6 text-purple-600" />;
      case 'lock': return <Lock className="w-6 h-6 text-orange-600" />;
      case 'mail': return <Mail className="w-6 h-6 text-yellow-600" />;
      case 'home': return <Home className="w-6 h-6 text-blue-600" />;
      default: return <Settings className="w-6 h-6 text-gray-600" />;
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fadeIn h-full flex flex-col">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Integrations & API</h2>
          <p className="text-gray-500">Connect PropStream to your favorite tools.</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        
        {/* Marketplace Grid */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
           {integrations.map(int => (
             <div key={int.id} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition group">
                <div className="flex justify-between items-start mb-3">
                   <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 group-hover:border-indigo-100 transition">
                      {getIcon(int.icon)}
                   </div>
                   <button 
                     onClick={() => toggleConnection(int.id)}
                     className={`px-3 py-1.5 rounded-full text-xs font-bold transition flex items-center gap-1 ${
                       int.status === 'Connected' 
                         ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                         : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                     }`}
                   >
                     {int.status === 'Connected' ? (
                       <><CheckCircle className="w-3 h-3" /> Connected</>
                     ) : (
                       <><XCircle className="w-3 h-3" /> Connect</>
                     )}
                   </button>
                </div>
                
                <h3 className="font-bold text-gray-800 mb-1">{int.name}</h3>
                <p className="text-sm text-gray-500 mb-3 line-clamp-2">{int.description}</p>
                
                <span className="inline-block px-2 py-0.5 rounded bg-gray-50 text-[10px] text-gray-500 font-medium uppercase border border-gray-100">
                  {int.category}
                </span>
             </div>
           ))}
        </div>

        {/* Developer Sidebar */}
        <div className="w-full lg:w-80 space-y-6">
           
           {/* API Keys */}
           <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                <Key className="w-5 h-5 text-gray-400" /> Developer API
              </h3>
              <p className="text-xs text-gray-500 mb-4">
                Use this key to authenticate requests to the PropStream API. Keep it secret.
              </p>
              
              <div className="bg-gray-900 rounded-lg p-3 mb-3 relative group">
                 <code className="text-green-400 text-xs font-mono break-all block">
                   {showKey ? apiKey : 'pk_live_••••••••••••••••'}
                 </code>
                 <button 
                   onClick={() => setShowKey(!showKey)}
                   className="absolute top-2 right-2 text-gray-500 hover:text-white text-xs"
                 >
                   {showKey ? 'Hide' : 'Show'}
                 </button>
              </div>

              <div className="flex gap-2">
                 <button className="flex-1 bg-white border border-gray-200 text-gray-700 py-2 rounded-lg text-xs font-bold hover:bg-gray-50 transition flex items-center justify-center gap-1">
                   <RefreshCw className="w-3 h-3" /> Roll Key
                 </button>
                 <button className="flex-1 bg-indigo-600 text-white py-2 rounded-lg text-xs font-bold hover:bg-indigo-700 transition">
                   View Docs
                 </button>
              </div>
           </div>

           {/* Webhooks */}
           <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-6">
              <h3 className="font-bold text-indigo-900 mb-2">Webhooks</h3>
              <p className="text-xs text-indigo-800 mb-4">
                Receive real-time events for ticket updates, payments, and lease signings.
              </p>
              
              <div className="space-y-2">
                 <div className="flex items-center gap-2 text-xs text-indigo-700">
                    <CheckCircle className="w-3 h-3 text-green-500" /> 
                    <span className="font-mono">ticket.created</span>
                 </div>
                 <div className="flex items-center gap-2 text-xs text-indigo-700">
                    <CheckCircle className="w-3 h-3 text-green-500" /> 
                    <span className="font-mono">payment.succeeded</span>
                 </div>
                 <div className="flex items-center gap-2 text-xs text-indigo-700">
                    <XCircle className="w-3 h-3 text-gray-400" /> 
                    <span className="font-mono text-gray-500">lease.expired</span>
                 </div>
              </div>

              <button className="w-full mt-4 bg-white border border-indigo-200 text-indigo-700 py-2 rounded-lg text-xs font-bold hover:bg-indigo-100 transition">
                 Manage Endpoints
              </button>
           </div>

        </div>

      </div>
    </div>
  );
};