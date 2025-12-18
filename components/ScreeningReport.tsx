import React from 'react';
import { ScreeningData, Applicant } from '../types';
import { 
  X, 
  ShieldCheck, 
  ShieldAlert, 
  User, 
  CreditCard, 
  Briefcase, 
  DollarSign, 
  CheckCircle,
  AlertTriangle,
  History,
  FileText
} from 'lucide-react';

interface ScreeningReportProps {
  applicant: Applicant;
  screening: ScreeningData;
  onClose: () => void;
  onApprove: () => void;
  onDecline: () => void;
}

export const ScreeningReport: React.FC<ScreeningReportProps> = ({ 
  applicant, 
  screening, 
  onClose,
  onApprove,
  onDecline
}) => {
  
  const getScoreColor = (score: number) => {
    if (score >= 750) return 'text-green-600';
    if (score >= 670) return 'text-blue-600';
    if (score >= 580) return 'text-orange-500';
    return 'text-red-600';
  };

  const getRecommendationColor = (rec: ScreeningData['recommendation']) => {
    switch (rec) {
      case 'Approve': return 'bg-green-100 text-green-700';
      case 'Conditional': return 'bg-yellow-100 text-yellow-700';
      case 'Decline': return 'bg-red-100 text-red-700';
    }
  };

  // Rent Coverage Calculation
  // Assuming a mock rent of $2,450 for demo context if not passed
  const rent = 2450; 
  const monthlyIncome = screening.annualIncome / 12;
  const rentCoverage = (monthlyIncome / rent).toFixed(1);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={onClose} />
      
      <div className="absolute inset-y-0 right-0 max-w-2xl w-full bg-white shadow-2xl flex flex-col animate-slideInRight">
        
        {/* Header */}
        <div className="h-16 border-b border-gray-200 flex items-center justify-between px-6 bg-gray-50 shrink-0">
          <div>
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-indigo-600" /> Screening Report
            </h2>
            <p className="text-xs text-gray-500">Report generated on {new Date().toLocaleDateString()}</p>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-8">
          
          {/* Top Summary Card */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm relative overflow-hidden">
             {/* Background Decoration */}
             <div className="absolute top-0 right-0 w-32 h-32 bg-gray-50 rounded-full -translate-y-16 translate-x-10"></div>
             
             <div className="flex justify-between items-start relative z-10">
                <div className="flex items-center gap-4">
                   <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center text-xl font-bold text-indigo-700">
                      {applicant.name.charAt(0)}
                   </div>
                   <div>
                      <h1 className="text-2xl font-bold text-gray-900">{applicant.name}</h1>
                      <div className="flex items-center gap-4 text-sm text-gray-500 mt-1">
                         <span className="flex items-center gap-1"><User className="w-4 h-4" /> Applicant</span>
                         <span className="flex items-center gap-1"><Briefcase className="w-4 h-4" /> {screening.employmentStatus}</span>
                      </div>
                   </div>
                </div>
                
                <div className="text-right">
                   <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Recommendation</span>
                   <span className={`px-3 py-1 rounded-full text-sm font-bold uppercase ${getRecommendationColor(screening.recommendation)}`}>
                      {screening.recommendation}
                   </span>
                </div>
             </div>
          </div>

          {/* Credit Score & Financials */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             
             {/* Credit Score Gauge */}
             <div className="bg-white border border-gray-200 rounded-xl p-6 flex flex-col items-center justify-center">
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Credit Score</h3>
                <div className="relative w-40 h-20 overflow-hidden mb-2">
                   <div className="absolute top-0 left-0 w-full h-40 rounded-full border-[12px] border-gray-100"></div>
                   <div 
                     className={`absolute top-0 left-0 w-full h-40 rounded-full border-[12px] border-t-transparent border-r-transparent border-l-transparent transition-all duration-1000 ${
                       screening.creditScore >= 700 ? 'border-b-green-500' : 
                       screening.creditScore >= 600 ? 'border-b-yellow-500' : 'border-b-red-500'
                     }`}
                     style={{ transform: `rotate(${(screening.creditScore / 850) * 180 - 45}deg)` }}
                   ></div>
                </div>
                <div className={`text-4xl font-bold ${getScoreColor(screening.creditScore)}`}>
                   {screening.creditScore}
                </div>
                <p className="text-xs text-gray-400 mt-2">Source: TransUnion</p>
             </div>

             {/* Income Analysis */}
             <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Income Analysis</h3>
                <div className="space-y-4">
                   <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Annual Income</span>
                      <span className="font-bold text-gray-900">${screening.annualIncome.toLocaleString()}</span>
                   </div>
                   <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Rent Coverage</span>
                      <span className={`font-bold ${Number(rentCoverage) >= 3 ? 'text-green-600' : 'text-orange-500'}`}>
                         {rentCoverage}x
                      </span>
                   </div>
                   <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Debt-to-Income</span>
                      <span className={`font-bold ${screening.debtToIncome < 35 ? 'text-green-600' : 'text-red-500'}`}>
                         {screening.debtToIncome}%
                      </span>
                   </div>
                   
                   <div className="pt-2 border-t border-gray-100">
                      <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                         <div className="bg-indigo-500 h-full" style={{ width: `${Math.min(100, (rent / monthlyIncome) * 100)}%` }}></div>
                      </div>
                      <p className="text-[10px] text-gray-400 mt-1 text-right">Rent as % of Income</p>
                   </div>
                </div>
             </div>
          </div>

          {/* Risk Factors */}
          <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
             <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-4 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-gray-500" /> Risk Factors
             </h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
                   <span className="text-sm font-medium text-gray-700">Criminal Record</span>
                   {screening.criminalRecord === 'Clear' ? (
                      <span className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">
                         <CheckCircle className="w-3 h-3" /> Clear
                      </span>
                   ) : (
                      <span className="flex items-center gap-1 text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded">
                         <ShieldAlert className="w-3 h-3" /> Alert
                      </span>
                   )}
                </div>
                
                <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
                   <span className="text-sm font-medium text-gray-700">Eviction History</span>
                   {screening.evictionRecord === 'Clear' ? (
                      <span className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">
                         <CheckCircle className="w-3 h-3" /> Clear
                      </span>
                   ) : (
                      <span className="flex items-center gap-1 text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded">
                         <ShieldAlert className="w-3 h-3" /> Alert
                      </span>
                   )}
                </div>

                <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
                   <span className="text-sm font-medium text-gray-700">Payment History</span>
                   <span className={`text-xs font-bold px-2 py-1 rounded ${
                      screening.paymentHistory >= 98 ? 'text-green-600 bg-green-50' : 'text-orange-600 bg-orange-50'
                   }`}>
                      {screening.paymentHistory}% On Time
                   </span>
                </div>

                <div className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
                   <span className="text-sm font-medium text-gray-700">Credit Utilization</span>
                   <span className="text-xs font-bold text-gray-600 bg-gray-100 px-2 py-1 rounded">
                      {screening.creditUtilization}% Used
                   </span>
                </div>
             </div>
          </div>

          {/* Notes */}
          {screening.notes && (
             <div className="bg-yellow-50 border border-yellow-100 rounded-xl p-4 flex gap-3">
                <FileText className="w-5 h-5 text-yellow-600 shrink-0" />
                <div>
                   <h4 className="text-sm font-bold text-yellow-800 mb-1">Analyst Notes</h4>
                   <p className="text-sm text-yellow-700">{screening.notes}</p>
                </div>
             </div>
          )}

        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-white border-t border-gray-200 flex gap-4 shrink-0">
           <button 
             onClick={onDecline}
             className="flex-1 py-3 border border-gray-300 rounded-lg text-gray-700 font-bold hover:bg-gray-50 transition"
           >
             Decline
           </button>
           <button 
             onClick={onApprove}
             className="flex-1 py-3 bg-indigo-600 rounded-lg text-white font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition"
           >
             Approve Application
           </button>
        </div>

      </div>
    </div>
  );
};