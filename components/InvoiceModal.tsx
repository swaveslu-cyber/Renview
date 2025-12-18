import React, { useState, useEffect } from 'react';
import { X, DollarSign, Clock, Wrench, Calculator, Loader2, CheckCircle } from 'lucide-react';
import { Ticket, Expense } from '../types';

interface InvoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  ticket: Ticket;
  contractorName: string;
  onSubmit: (expense: Expense) => void;
}

export const InvoiceModal: React.FC<InvoiceModalProps> = ({ 
  isOpen, 
  onClose, 
  ticket, 
  contractorName, 
  onSubmit 
}) => {
  const [laborHours, setLaborHours] = useState('2');
  const [hourlyRate, setHourlyRate] = useState('85');
  const [partsCost, setPartsCost] = useState('0');
  const [description, setDescription] = useState(`Repair services for: ${ticket.title}`);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      setDescription(`Repair services for: ${ticket.title}`);
      setLaborHours('2');
      setPartsCost('0');
    }
  }, [isOpen, ticket]);

  if (!isOpen) return null;

  const laborTotal = Number(laborHours) * Number(hourlyRate);
  const partsTotal = Number(partsCost);
  const grandTotal = laborTotal + partsTotal;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API delay
    setTimeout(() => {
      const newExpense: Expense = {
        id: Math.random().toString(36).substr(2, 9),
        description: description,
        propertyId: ticket.propertyId,
        amount: grandTotal,
        date: new Date().toISOString(),
        category: 'Maintenance',
        ticketId: ticket.id
      };

      onSubmit(newExpense);
      setIsSubmitting(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-gray-900 p-6 text-white flex justify-between items-start">
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Calculator className="w-5 h-5 text-indigo-400" /> Generate Invoice
            </h2>
            <p className="text-gray-400 text-sm mt-1">Ticket #{ticket.id} • {ticket.title}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-6">
          
          {/* Labor Section */}
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
            <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4" /> Labor Costs
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Hours Worked</label>
                <input 
                  type="number" 
                  step="0.5"
                  value={laborHours}
                  onChange={(e) => setLaborHours(e.target.value)}
                  className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Rate ($/hr)</label>
                <div className="relative">
                  <span className="absolute left-3 top-2 text-gray-400">$</span>
                  <input 
                    type="number" 
                    value={hourlyRate}
                    onChange={(e) => setHourlyRate(e.target.value)}
                    className="w-full border border-gray-300 rounded-md p-2 pl-6 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                    required
                  />
                </div>
              </div>
            </div>
            <div className="mt-3 text-right text-sm font-semibold text-gray-700">
              Labor Subtotal: ${laborTotal.toFixed(2)}
            </div>
          </div>

          {/* Parts Section */}
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-100">
            <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Wrench className="w-4 h-4" /> Materials & Parts
            </h3>
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-1">Total Parts Cost</label>
              <div className="relative">
                <span className="absolute left-3 top-2 text-gray-400">$</span>
                <input 
                  type="number" 
                  step="0.01"
                  value={partsCost}
                  onChange={(e) => setPartsCost(e.target.value)}
                  className="w-full border border-gray-300 rounded-md p-2 pl-6 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Invoice Description</label>
            <textarea 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none h-20"
              required
            />
          </div>

          {/* Total */}
          <div className="flex justify-between items-end border-t border-gray-200 pt-4">
            <div className="text-sm text-gray-500">
              <p>Payable to: <span className="font-semibold text-gray-800">{contractorName}</span></p>
              <p className="text-xs">Net 30 Terms</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-500 mb-1">Total Due</p>
              <h3 className="text-3xl font-bold text-indigo-600">${grandTotal.toFixed(2)}</h3>
            </div>
          </div>

          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-bold text-lg shadow-lg shadow-indigo-200 transition flex items-center justify-center gap-2 disabled:opacity-70"
          >
            {isSubmitting ? (
              <><Loader2 className="w-5 h-5 animate-spin" /> Submitting Invoice...</>
            ) : (
              <><CheckCircle className="w-5 h-5" /> Submit Invoice & Complete Job</>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};