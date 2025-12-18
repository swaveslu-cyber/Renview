import React, { useState } from 'react';
import { X, User, Calendar, Clock, CheckCircle, Copy, Loader2, Share2 } from 'lucide-react';
import { Visitor } from '../types';

interface VisitorAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  tenantName: string;
  unitId: string;
  onGenerate: (visitor: Visitor) => void;
}

export const VisitorAccessModal: React.FC<VisitorAccessModalProps> = ({ 
  isOpen, 
  onClose, 
  tenantName, 
  unitId, 
  onGenerate 
}) => {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [guestName, setGuestName] = useState('');
  const [type, setType] = useState<Visitor['type']>('Guest');
  const [validDate, setValidDate] = useState(new Date().toISOString().split('T')[0]);
  const [duration, setDuration] = useState('4'); // hours
  const [accessCode, setAccessCode] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);

    setTimeout(() => {
      const code = Math.floor(1000 + Math.random() * 9000).toString();
      setAccessCode(code);
      
      const validFrom = new Date();
      const validUntil = new Date(validFrom.getTime() + parseInt(duration) * 60 * 60 * 1000);

      const visitor: Visitor = {
        id: Math.random().toString(36).substr(2, 9),
        guestName,
        type,
        hostName: tenantName,
        unitId,
        propertyId: 'p1', // Mock
        accessCode: code,
        validFrom: validFrom.toISOString(),
        validUntil: validUntil.toISOString(),
        status: 'Scheduled'
      };

      onGenerate(visitor);
      setIsGenerating(false);
      setStep('success');
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col">
        
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Visitor Access</h2>
            <p className="text-sm text-gray-500">Grant temporary access to a guest.</p>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {step === 'form' ? (
            <form onSubmit={handleSubmit} className="space-y-4">
               <div>
                 <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Guest Name</label>
                 <div className="relative">
                   <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                   <input 
                     type="text" 
                     value={guestName}
                     onChange={(e) => setGuestName(e.target.value)}
                     className="w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                     placeholder="e.g. Alice Green"
                     required
                   />
                 </div>
               </div>

               <div>
                 <label className="block text-xs font-bold text-gray-700 uppercase mb-2">Visit Type</label>
                 <div className="flex gap-2">
                    {['Guest', 'Delivery', 'Service'].map(t => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setType(t as any)}
                        className={`flex-1 py-2 text-xs font-bold rounded-lg border transition ${
                          type === t ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                 </div>
               </div>

               <div className="grid grid-cols-2 gap-4">
                  <div>
                     <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Date</label>
                     <div className="relative">
                       <Calendar className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                       <input 
                         type="date"
                         value={validDate}
                         onChange={(e) => setValidDate(e.target.value)}
                         className="w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                       />
                     </div>
                  </div>
                  <div>
                     <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Duration</label>
                     <div className="relative">
                       <Clock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                       <select 
                         value={duration}
                         onChange={(e) => setDuration(e.target.value)}
                         className="w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                       >
                         <option value="1">1 Hour</option>
                         <option value="4">4 Hours</option>
                         <option value="12">12 Hours</option>
                         <option value="24">24 Hours</option>
                       </select>
                     </div>
                  </div>
               </div>

               <button 
                 type="submit" 
                 disabled={isGenerating}
                 className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-bold shadow-lg shadow-indigo-200 transition flex items-center justify-center gap-2 mt-2"
               >
                 {isGenerating ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Generate Pass'}
               </button>
            </form>
          ) : (
            <div className="text-center animate-scaleIn">
               <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                 <CheckCircle className="w-8 h-8" />
               </div>
               <h3 className="text-2xl font-bold text-gray-900 mb-1">Pass Created!</h3>
               <p className="text-gray-500 text-sm mb-6">Share this code with {guestName}.</p>

               <div className="bg-gray-100 p-6 rounded-xl mb-6 border border-gray-200">
                  <span className="block text-xs text-gray-500 font-bold uppercase mb-2">Access Code</span>
                  <span className="block text-4xl font-mono font-bold text-gray-800 tracking-[0.2em]">{accessCode}</span>
                  <p className="text-xs text-gray-400 mt-2">Valid for {duration} hours</p>
               </div>

               <div className="flex gap-3">
                  <button className="flex-1 bg-white border border-gray-300 text-gray-700 py-2.5 rounded-lg font-bold hover:bg-gray-50 transition flex items-center justify-center gap-2">
                     <Copy className="w-4 h-4" /> Copy
                  </button>
                  <button className="flex-1 bg-indigo-600 text-white py-2.5 rounded-lg font-bold hover:bg-indigo-700 transition flex items-center justify-center gap-2">
                     <Share2 className="w-4 h-4" /> Share
                  </button>
               </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};