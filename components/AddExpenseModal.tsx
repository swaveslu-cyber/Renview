import React, { useState, useRef } from 'react';
import { X, UploadCloud, DollarSign, Calendar, Tag, FileText, Loader2, Sparkles, Building, Camera } from 'lucide-react';
import { Expense, Property } from '../types';
import { parseReceiptWithAI } from '../services/aiService';

interface AddExpenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (expense: Omit<Expense, 'id'>) => void;
  properties: Property[];
}

export const AddExpenseModal: React.FC<AddExpenseModalProps> = ({ isOpen, onClose, onSubmit, properties }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [category, setCategory] = useState<Expense['category']>('Maintenance');
  const [propertyId, setPropertyId] = useState(properties[0]?.id || '');
  const [receiptImage, setReceiptImage] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64 = reader.result as string;
        setReceiptImage(base64);
        
        // Trigger AI Scan
        setIsScanning(true);
        const result = await parseReceiptWithAI(base64);
        setIsScanning(false);

        if (result) {
          setDescription(`${result.merchant} - ${result.description}`);
          setAmount(result.amount.toString());
          setDate(result.date);
          // @ts-ignore
          if (result.category) setCategory(result.category);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      description,
      amount: parseFloat(amount),
      date,
      category,
      propertyId,
    });
    // Reset
    setDescription('');
    setAmount('');
    setReceiptImage(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        
        <div className="bg-white p-6 border-b border-gray-100 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Add New Expense</h2>
            <p className="text-gray-500 text-sm">Upload a receipt or enter manually.</p>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6 overflow-y-auto">
          
          {/* Receipt Upload Area */}
          <div 
            onClick={() => fileInputRef.current?.click()}
            className={`relative rounded-xl border-2 border-dashed p-6 text-center cursor-pointer transition overflow-hidden group ${
              receiptImage ? 'border-green-300 bg-green-50' : 'border-gray-300 hover:border-indigo-400 hover:bg-indigo-50'
            }`}
          >
            {receiptImage ? (
               <div className="flex items-center gap-4">
                  <img src={receiptImage} alt="Receipt" className="w-16 h-16 object-cover rounded-lg shadow-sm" />
                  <div className="text-left">
                     <p className="text-green-700 font-bold text-sm flex items-center gap-2">
                        <CheckCircleIcon className="w-4 h-4" /> Receipt Uploaded
                     </p>
                     <p className="text-xs text-green-600">Click to change</p>
                  </div>
               </div>
            ) : (
               <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition">
                     <Camera className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-bold text-gray-700">Scan Receipt with AI</p>
                  <p className="text-xs text-gray-500 mt-1">We'll extract the details for you.</p>
               </div>
            )}
            
            {isScanning && (
               <div className="absolute inset-0 bg-white/90 backdrop-blur-sm flex flex-col items-center justify-center z-10">
                  <Loader2 className="w-8 h-8 text-indigo-600 animate-spin mb-2" />
                  <p className="text-indigo-600 font-bold text-sm animate-pulse">Analyzing Receipt...</p>
               </div>
            )}
            
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*"
              onChange={handleFileChange} 
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div>
               <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Amount</label>
               <div className="relative">
                 <DollarSign className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                 <input 
                   type="number" 
                   step="0.01"
                   value={amount}
                   onChange={(e) => setAmount(e.target.value)}
                   className="w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                   placeholder="0.00"
                   required
                 />
               </div>
             </div>
             <div>
               <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Date</label>
               <div className="relative">
                 <Calendar className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                 <input 
                   type="date" 
                   value={date}
                   onChange={(e) => setDate(e.target.value)}
                   className="w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                   required
                 />
               </div>
             </div>
          </div>

          <div>
             <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Description / Payee</label>
             <div className="relative">
               <FileText className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
               <input 
                 type="text" 
                 value={description}
                 onChange={(e) => setDescription(e.target.value)}
                 className="w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                 placeholder="e.g. Home Depot - Paint Supplies"
                 required
               />
             </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div>
               <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Category</label>
               <div className="relative">
                 <Tag className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                 <select 
                   value={category}
                   onChange={(e) => setCategory(e.target.value as any)}
                   className="w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                 >
                   <option value="Maintenance">Maintenance</option>
                   <option value="Utilities">Utilities</option>
                   <option value="Insurance">Insurance</option>
                   <option value="Management Fee">Management Fee</option>
                   <option value="Capital Expenditure">Capital Expenditure</option>
                   <option value="Other">Other</option>
                 </select>
               </div>
             </div>
             <div>
               <label className="block text-xs font-bold text-gray-700 uppercase mb-1">Property</label>
               <div className="relative">
                 <Building className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                 <select 
                   value={propertyId}
                   onChange={(e) => setPropertyId(e.target.value)}
                   className="w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                 >
                   {properties.map(p => (
                     <option key={p.id} value={p.id}>{p.name}</option>
                   ))}
                 </select>
               </div>
             </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-bold shadow-lg shadow-indigo-200 transition flex items-center justify-center gap-2 mt-4"
          >
            Save Expense
          </button>

        </form>
      </div>
    </div>
  );
};

const CheckCircleIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);