import React, { useState } from 'react';
import { 
  CheckCircle, 
  ChevronRight, 
  FileText, 
  Shield, 
  CreditCard, 
  PenTool, 
  Loader2, 
  Building 
} from 'lucide-react';

interface TenantOnboardingProps {
  onComplete: () => void;
}

export const TenantOnboarding: React.FC<TenantOnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [isSigning, setIsSigning] = useState(false);
  const [signature, setSignature] = useState('');
  const [setupOptions, setSetupOptions] = useState({
    insurance: true,
    autopay: true
  });

  const handleSign = () => {
    if (!signature) return;
    setIsSigning(true);
    setTimeout(() => {
      setIsSigning(false);
      setStep(3);
    }, 1500);
  };

  const handleFinalize = () => {
    setIsSigning(true); // Re-using loading state
    setTimeout(() => {
      onComplete();
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      
      {/* Progress Header */}
      <div className="w-full max-w-2xl mb-8">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
              P
            </div>
            <span className="font-bold text-gray-800 text-lg">PropStream</span>
          </div>
          <span className="text-sm text-gray-500 font-medium">Step {step} of 3</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-indigo-600 transition-all duration-500 ease-out"
            style={{ width: `${(step / 3) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl border border-gray-100 overflow-hidden min-h-[500px] flex flex-col">
        
        {/* Step 1: Welcome & Verification */}
        {step === 1 && (
          <div className="p-8 flex-1 flex flex-col animate-fadeIn">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building className="w-8 h-8" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome to Sunset Heights</h1>
              <p className="text-gray-500">Please verify your details to access your resident portal.</p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 space-y-4 mb-8">
              <div className="flex justify-between items-center border-b border-gray-200 pb-3">
                <span className="text-gray-500 text-sm">Property</span>
                <span className="font-semibold text-gray-800">Sunset Heights</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-200 pb-3">
                <span className="text-gray-500 text-sm">Unit</span>
                <span className="font-semibold text-gray-800">402</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-200 pb-3">
                <span className="text-gray-500 text-sm">Future Resident</span>
                <span className="font-semibold text-gray-800">Sarah Jenkins</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 text-sm">Lease Term</span>
                <span className="font-semibold text-gray-800">12 Months</span>
              </div>
            </div>

            <div className="mt-auto">
              <button 
                onClick={() => setStep(2)}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-bold text-lg transition shadow-lg shadow-indigo-200 flex items-center justify-center gap-2"
              >
                Verify & Continue <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Digital Lease Signing */}
        {step === 2 && (
          <div className="flex-1 flex flex-col animate-fadeIn">
            <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
              <h2 className="font-bold text-gray-800 flex items-center gap-2">
                <FileText className="w-5 h-5 text-gray-500" /> Lease Agreement
              </h2>
              <button className="text-indigo-600 text-sm font-medium hover:underline">Download PDF</button>
            </div>
            
            {/* Scrollable Document Area */}
            <div className="flex-1 overflow-y-auto p-8 bg-gray-50/50">
              <div className="bg-white shadow-sm border border-gray-200 p-8 max-w-lg mx-auto min-h-[600px] text-sm text-gray-600 leading-relaxed font-serif">
                <h3 className="text-center font-bold text-gray-900 text-xl mb-6 uppercase border-b-2 border-gray-800 pb-4">Residential Lease Agreement</h3>
                <p className="mb-4">
                  <strong>PARTIES:</strong> This Lease Agreement (the "Agreement") is made and entered into on this 25th day of October, 2023, by and between PropStream Management ("Landlord") and Sarah Jenkins ("Tenant").
                </p>
                <p className="mb-4">
                  <strong>PROPERTY:</strong> Landlord agrees to rent to Tenant the property located at 1240 Sunset Blvd, Unit 402, Los Angeles, CA 90026.
                </p>
                <p className="mb-4">
                  <strong>TERM:</strong> The Term of this Lease shall begin on November 1st, 2023, and end on October 31st, 2024.
                </p>
                <p className="mb-4">
                  <strong>RENT:</strong> Tenant agrees to pay Landlord rent in the amount of $2,450.00 per month, due on the 1st day of each month.
                </p>
                <p className="mb-4">
                  <strong>SECURITY DEPOSIT:</strong> Tenant shall pay a security deposit of $2,450.00 prior to move-in.
                </p>
                <p className="mb-4">
                  <strong>UTILITIES:</strong> Tenant is responsible for Electricity and Internet. Water and Trash are included.
                </p>
                <div className="my-8 p-4 bg-yellow-50 border border-yellow-100 rounded text-xs text-yellow-800 italic">
                  By signing below, you acknowledge that you have read and understood all terms and conditions of this agreement.
                </div>
              </div>
            </div>

            {/* Signature Area */}
            <div className="p-6 bg-white border-t border-gray-200 shadow-lg z-10">
              <div className="max-w-lg mx-auto space-y-4">
                <label className="block text-sm font-bold text-gray-700">Type your full name to sign</label>
                <div className="flex gap-4">
                  <input 
                    type="text" 
                    value={signature}
                    onChange={(e) => setSignature(e.target.value)}
                    placeholder="e.g. Sarah Jenkins"
                    className="flex-1 border border-gray-300 rounded-lg px-4 py-2 font-script text-2xl text-indigo-900 focus:ring-2 focus:ring-indigo-500 outline-none"
                    style={{ fontFamily: 'cursive' }}
                  />
                  <button 
                    onClick={handleSign}
                    disabled={!signature || isSigning}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-bold disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center gap-2 min-w-[140px] justify-center"
                  >
                    {isSigning ? <Loader2 className="w-5 h-5 animate-spin" /> : <><PenTool className="w-4 h-4" /> Sign Lease</>}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Setup & Completion */}
        {step === 3 && (
          <div className="p-8 flex-1 flex flex-col animate-fadeIn">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-scaleIn">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Lease Signed Successfully!</h1>
              <p className="text-gray-500">Just a few more settings to get you settled.</p>
            </div>

            <div className="space-y-4 max-w-md mx-auto w-full mb-8">
              
              <div 
                onClick={() => setSetupOptions(s => ({ ...s, insurance: !s.insurance }))}
                className={`p-4 rounded-xl border-2 cursor-pointer transition flex items-center gap-4 ${
                  setupOptions.insurance ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  setupOptions.insurance ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-gray-300'
                }`}>
                  {setupOptions.insurance && <CheckCircle className="w-4 h-4" />}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-800 flex items-center gap-2">
                    <Shield className="w-4 h-4 text-gray-500" /> Renters Insurance
                  </h3>
                  <p className="text-xs text-gray-500">Add coverage for $12/mo via Lemonade</p>
                </div>
              </div>

              <div 
                onClick={() => setSetupOptions(s => ({ ...s, autopay: !s.autopay }))}
                className={`p-4 rounded-xl border-2 cursor-pointer transition flex items-center gap-4 ${
                  setupOptions.autopay ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  setupOptions.autopay ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-gray-300'
                }`}>
                   {setupOptions.autopay && <CheckCircle className="w-4 h-4" />}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-800 flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-gray-500" /> Auto-Pay Rent
                  </h3>
                  <p className="text-xs text-gray-500">Avoid late fees. Charge on the 1st.</p>
                </div>
              </div>

            </div>

            <div className="mt-auto max-w-md mx-auto w-full">
              <button 
                onClick={handleFinalize}
                disabled={isSigning}
                className="w-full bg-gray-900 hover:bg-black text-white py-3 rounded-xl font-bold text-lg transition shadow-xl flex items-center justify-center gap-2"
              >
                {isSigning ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> Setting up Account...</>
                ) : (
                  <>Enter Dashboard <ChevronRight className="w-5 h-5" /></>
                )}
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};