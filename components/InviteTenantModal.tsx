import React, { useState, useEffect } from 'react';
import { X, User, Mail, Calendar, DollarSign, Link as LinkIcon, CheckCircle, Copy, Send, Loader2 } from 'lucide-react';
import { Applicant } from '../types';

interface InviteTenantModalProps {
  isOpen: boolean;
  onClose: () => void;
  propertyId: string;
  unitId: string;
  onSubmit: (applicant: Omit<Applicant, 'id' | 'appliedDate'>) => void;
}

export const InviteTenantModal: React.FC<InviteTenantModalProps> = ({ 
  isOpen, 
  onClose, 
  propertyId, 
  unitId,
  onSubmit 
}) => {
  const [step, setStep] = useState<'form' | 'generating' | 'success'>('form');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    rentAmount: '2450',
    leaseStart: '',
    leaseEnd: ''
  });
  const [magicLink, setMagicLink] = useState('');
  const [copied, setCopied] = useState(false);

  // Set default dates on open
  useEffect(() => {
    if (isOpen) {
      setStep('form');
      const today = new Date();
      const nextMonth = new Date(today.getFullYear(), today.getMonth() + 1, 1);
      const nextYear = new Date(nextMonth.getFullYear() + 1, nextMonth.getMonth(), 0); // Last day of previous month next year
      
      setFormData(prev => ({
        ...prev,
        leaseStart: nextMonth.toISOString().split('T')[0],
        leaseEnd: nextYear.toISOString().split('T')[0]
      }));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('generating');

    // Simulate API Link Generation
    setTimeout(() => {
      const uniqueId = Math.random().toString(36).substring(7);
      setMagicLink(`https://propstream.app/onboard/${uniqueId}?unit=${unitId}`);
      
      // Add to applicant list in background
      onSubmit({
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        propertyId,
        unitId,
        status: 'Lease Sent',
        creditScore: undefined, // Not yet screened
        monthlyIncome: undefined
      });

      setStep('success');
    }, 1500);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(magicLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Invite New Tenant</h2>
            <p className="text-sm text-gray-500">Unit {unitId}</p>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {step === 'form' && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">First Name</label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input 
                      type="text" 
                      required
                      value={formData.firstName}
                      onChange={e => setFormData({...formData, firstName: e.target.value})}
                      className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                      placeholder="Jane"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Last Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.lastName}
                    onChange={e => setFormData({...formData, lastName: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                    placeholder="jane.doe@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div>
                   <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Lease Start</label>
                   <input 
                      type="date"
                      required
                      value={formData.leaseStart}
                      onChange={e => setFormData({...formData, leaseStart: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                   />
                </div>
                <div>
                   <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Lease End</label>
                   <input 
                      type="date"
                      required
                      value={formData.leaseEnd}
                      onChange={e => setFormData({...formData, leaseEnd: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                   />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Monthly Rent</label>
                <div className="relative">
                  <DollarSign className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input 
                    type="number" 
                    required
                    value={formData.rentAmount}
                    onChange={e => setFormData({...formData, rentAmount: e.target.value})}
                    className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
              </div>

              <div className="pt-4">
                <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg shadow-lg shadow-indigo-200 transition flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" /> Send Invitation
                </button>
              </div>
            </form>
          )}

          {step === 'generating' && (
            <div className="flex flex-col items-center justify-center py-12">
               <Loader2 className="w-12 h-12 text-indigo-600 animate-spin mb-4" />
               <h3 className="text-lg font-bold text-gray-800">Creating Digital Lease...</h3>
               <p className="text-gray-500 text-sm">Generating secure magic link.</p>
            </div>
          )}

          {step === 'success' && (
            <div className="text-center py-4 animate-scaleIn">
               <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                 <CheckCircle className="w-8 h-8" />
               </div>
               <h3 className="text-2xl font-bold text-gray-900 mb-2">Invitation Sent!</h3>
               <p className="text-gray-500 text-sm mb-6 max-w-xs mx-auto">
                 We've emailed {formData.firstName} a link to sign their lease. You can also copy it below.
               </p>

               <div className="bg-gray-100 p-4 rounded-xl flex items-center justify-between gap-3 mb-6 border border-gray-200">
                  <div className="flex items-center gap-3 overflow-hidden">
                     <div className="bg-white p-2 rounded-lg text-indigo-600">
                        <LinkIcon className="w-5 h-5" />
                     </div>
                     <span className="text-sm font-mono text-gray-600 truncate">{magicLink}</span>
                  </div>
                  <button 
                    onClick={handleCopy}
                    className="p-2 hover:bg-white rounded-lg transition text-gray-500 hover:text-indigo-600"
                    title="Copy Link"
                  >
                    {copied ? <CheckCircle className="w-5 h-5 text-green-600" /> : <Copy className="w-5 h-5" />}
                  </button>
               </div>

               <button 
                 onClick={onClose}
                 className="text-indigo-600 font-bold text-sm hover:underline"
               >
                 Close
               </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};