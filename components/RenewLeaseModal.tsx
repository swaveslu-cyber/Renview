import React, { useState } from 'react';
import { X, Calendar, DollarSign, TrendingUp, Send, Loader2 } from 'lucide-react';
import { RenewalOffer } from '../types';

interface RenewLeaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  tenantName: string;
  currentRent: number;
  propertyId: string;
  unitId: string;
  onSubmit: (offer: RenewalOffer) => void;
}

export const RenewLeaseModal: React.FC<RenewLeaseModalProps> = ({ 
  isOpen, 
  onClose, 
  tenantName, 
  currentRent,
  propertyId,
  unitId,
  onSubmit 
}) => {
  const [newRent, setNewRent] = useState((currentRent * 1.05).toFixed(0)); // Default 5% increase
  const [leaseStart, setLeaseStart] = useState('');
  const [leaseEnd, setLeaseEnd] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const increaseAmount = Number(newRent) - currentRent;
  const percentChange = ((increaseAmount / currentRent) * 100).toFixed(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const offer: RenewalOffer = {
        id: Math.random().toString(36).substr(2, 9),
        propertyId,
        unitId,
        tenantName,
        currentRent,
        newRent: Number(newRent),
        leaseStart,
        leaseEnd,
        status: 'Pending',
        sentDate: new Date().toISOString()
      };
      
      onSubmit(offer);
      setIsSubmitting(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="bg-indigo-600 p-6 text-white flex justify-between items-start">
          <div>
            <h2 className="text-xl font-bold">Lease Renewal Offer</h2>
            <p className="text-indigo-200 text-sm mt-1">{tenantName} • Unit {unitId}</p>
          </div>
          <button onClick={onClose} className="text-indigo-200 hover:text-white transition">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          
          {/* Rent Adjustment */}
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
             <div className="flex justify-between items-end mb-4">
               <div>
                 <p className="text-xs font-bold text-gray-500 uppercase">Current Rent</p>
                 <p className="text-xl font-bold text-gray-700">${currentRent.toLocaleString()}</p>
               </div>
               <div className="text-right">
                 <p className="text-xs font-bold text-indigo-600 uppercase">New Rent</p>
                 <div className="relative">
                   <span className="absolute left-0 top-1 text-gray-400 font-bold">$</span>
                   <input 
                     type="number" 
                     value={newRent}
                     onChange={(e) => setNewRent(e.target.value)}
                     className="w-32 bg-transparent border-b-2 border-indigo-500 text-2xl font-bold text-indigo-700 focus:outline-none pl-4 text-right"
                   />
                 </div>
               </div>
             </div>
             
             <div className="flex items-center gap-2 text-sm">
                <TrendingUp className={`w-4 h-4 ${Number(percentChange) > 0 ? 'text-green-500' : 'text-gray-400'}`} />
                <span className={`font-bold ${Number(percentChange) > 0 ? 'text-green-600' : 'text-gray-500'}`}>
                  {Number(percentChange) > 0 ? '+' : ''}{percentChange}% 
                </span>
                <span className="text-gray-500">increase (${increaseAmount}/mo)</span>
             </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-4">
             <div>
               <label className="block text-xs font-bold text-gray-700 uppercase mb-1">New Lease Start</label>
               <input 
                 type="date" 
                 value={leaseStart}
                 onChange={(e) => setLeaseStart(e.target.value)}
                 className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                 required
               />
             </div>
             <div>
               <label className="block text-xs font-bold text-gray-700 uppercase mb-1">New Lease End</label>
               <input 
                 type="date" 
                 value={leaseEnd}
                 onChange={(e) => setLeaseEnd(e.target.value)}
                 className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                 required
               />
             </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg flex gap-3 text-blue-800 text-sm">
             <Calendar className="w-5 h-5 shrink-0" />
             <p>This will generate a new lease document and email the tenant an offer to e-sign directly from their portal.</p>
          </div>

          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-bold shadow-lg shadow-indigo-200 transition flex items-center justify-center gap-2 disabled:opacity-70"
          >
            {isSubmitting ? (
              <><Loader2 className="w-5 h-5 animate-spin" /> Sending Offer...</>
            ) : (
              <><Send className="w-5 h-5" /> Send Renewal Offer</>
            )}
          </button>

        </form>
      </div>
    </div>
  );
};