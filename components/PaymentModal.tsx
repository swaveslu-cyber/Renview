import React, { useState } from 'react';
import { X, CreditCard, CheckCircle, Lock, Calendar, DollarSign, Loader2 } from 'lucide-react';
import { Payment } from '../types';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  totalDue: number;
  tenantName: string;
  onPaymentComplete: (payment: Payment) => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, totalDue, tenantName, onPaymentComplete }) => {
  const [amount, setAmount] = useState(totalDue.toString());
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'bank'>('bank');
  const [isAutoPay, setIsAutoPay] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handlePayment = () => {
    setIsProcessing(true);
    
    // Simulate API call and success
    setTimeout(() => {
      const newPayment: Payment = {
        id: Math.random().toString(36).substr(2, 9),
        tenantName: tenantName,
        propertyId: 'p1', // Mock association
        unitId: '402',
        amount: Number(amount),
        date: new Date().toISOString(),
        status: 'Paid',
        type: 'Rent'
      };

      setIsProcessing(false);
      setIsSuccess(true);
      onPaymentComplete(newPayment);

      setTimeout(() => {
        onClose();
        setIsSuccess(false);
      }, 2000);
    }, 1500);
  };

  const fees = paymentMethod === 'card' ? Math.round(Number(amount) * 0.029) : 0;
  const total = Number(amount) + fees;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative">
        
        {/* Close Button */}
        {!isSuccess && (
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-500 transition z-10"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        {isSuccess ? (
          <div className="p-12 flex flex-col items-center justify-center text-center animate-scaleIn">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h3>
            <p className="text-gray-500">Your receipt has been emailed to you.</p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="bg-indigo-600 p-6 text-white text-center relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-10 rounded-full -translate-y-16 translate-x-16"></div>
               <p className="text-indigo-200 text-sm font-medium uppercase tracking-wider mb-1">Total Balance Due</p>
               <h2 className="text-4xl font-bold">${totalDue.toLocaleString()}</h2>
               <div className="mt-4 flex items-center justify-center gap-2 text-indigo-100 text-xs bg-indigo-700/50 py-1.5 px-3 rounded-full inline-flex">
                 <Lock className="w-3 h-3" /> Secure 256-bit SSL Encrypted
               </div>
            </div>

            <div className="p-6 space-y-6">
              
              {/* Payment Amount (Split Logic) */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 flex justify-between">
                  Payment Amount
                  <span className="text-xs font-normal text-indigo-600 cursor-pointer hover:underline">
                    Splitting rent? Edit amount
                  </span>
                </label>
                <div className="relative">
                  <DollarSign className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input 
                    type="number" 
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-lg font-bold text-gray-800"
                  />
                </div>
              </div>

              {/* Payment Method */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Payment Method</label>
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => setPaymentMethod('bank')}
                    className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-2 transition ${
                      paymentMethod === 'bank' 
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700' 
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <div className="bg-white p-2 rounded shadow-sm">
                      <DollarSign className="w-5 h-5 text-gray-600" />
                    </div>
                    <span className="text-sm font-medium">Bank Transfer</span>
                    <span className="text-[10px] text-green-600 font-bold">No Fee</span>
                  </button>

                  <button 
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-2 transition ${
                      paymentMethod === 'card' 
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700' 
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <div className="bg-white p-2 rounded shadow-sm">
                      <CreditCard className="w-5 h-5 text-gray-600" />
                    </div>
                    <span className="text-sm font-medium">Card</span>
                    <span className="text-[10px] text-gray-500">2.9% Fee</span>
                  </button>
                </div>
              </div>

              {/* Breakdown */}
              <div className="bg-gray-50 p-4 rounded-xl space-y-2">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Base Rent</span>
                  <span>${Number(amount).toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Processing Fee</span>
                  <span>${fees.toLocaleString()}</span>
                </div>
                <div className="border-t border-gray-200 pt-2 flex justify-between font-bold text-gray-900">
                  <span>Total Payment</span>
                  <span>${total.toLocaleString()}</span>
                </div>
              </div>

              {/* Auto-Pay Toggle */}
              <div className="flex items-center gap-3 p-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition cursor-pointer" onClick={() => setIsAutoPay(!isAutoPay)}>
                <div className={`w-10 h-6 rounded-full p-1 transition duration-200 ${isAutoPay ? 'bg-indigo-600' : 'bg-gray-300'}`}>
                  <div className={`bg-white w-4 h-4 rounded-full shadow-sm transition transform ${isAutoPay ? 'translate-x-4' : ''}`}></div>
                </div>
                <div className="flex-1">
                  <span className="block text-sm font-bold text-gray-800">Enable Auto-Pay</span>
                  <span className="text-xs text-gray-500">Charge my account on the 1st of each month</span>
                </div>
                <Calendar className="w-5 h-5 text-gray-400" />
              </div>

              {/* Action Button */}
              <button 
                onClick={handlePayment}
                disabled={isProcessing}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3.5 rounded-xl font-bold shadow-lg shadow-indigo-200 transition transform active:scale-95 disabled:opacity-70 disabled:scale-100 flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" /> Processing...
                  </>
                ) : (
                  <>
                    Pay ${total.toLocaleString()}
                  </>
                )}
              </button>

            </div>
          </>
        )}
      </div>
    </div>
  );
};