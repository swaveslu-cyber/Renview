import React, { useState } from 'react';
import { DataImportJob } from '../types';
import { 
  UploadCloud, 
  File, 
  CheckCircle, 
  XCircle, 
  Loader2, 
  ChevronRight, 
  Database,
  ArrowRight
} from 'lucide-react';

interface DataImportCenterProps {
  jobs: DataImportJob[];
}

export const DataImportCenter: React.FC<DataImportCenterProps> = ({ jobs: initialJobs }) => {
  const [jobs, setJobs] = useState<DataImportJob[]>(initialJobs);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1); // 1: Upload, 2: Map, 3: Validate, 4: Import
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
      setStep(2);
    }
  };
  
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setStep(2);
    }
  };

  const handleProcessStep = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setStep(prev => (prev + 1) as any);
      setIsProcessing(false);
      if(step === 4) {
        // Finalize
        // Toast triggered in parent component if hooked up, or silently success in this view
        setStep(1);
        setFile(null);
      }
    }, 1500);
  };
  
  const renderStepContent = () => {
    switch(step) {
      case 1:
        return (
          <div 
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleFileDrop}
            className="border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center text-center hover:border-indigo-400 hover:bg-indigo-50 transition"
          >
            <UploadCloud className="w-12 h-12 text-gray-400 mb-4" />
            <p className="font-bold text-gray-700">Drag & drop your CSV file here</p>
            <p className="text-sm text-gray-500 mb-4">or</p>
            <label className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium cursor-pointer hover:bg-indigo-700">
              Browse Files
              <input type="file" className="hidden" accept=".csv" onChange={handleFileSelect} />
            </label>
            <p className="text-xs text-gray-400 mt-4">Download a template: 
              <a href="#" className="underline">Properties</a>, <a href="#" className="underline">Tenants</a>
            </p>
          </div>
        );
      case 2:
        return (
          <div className="animate-fadeIn">
            <h3 className="font-bold text-lg mb-4">Step 2: Map Fields</h3>
            <p className="text-sm text-gray-500 mb-4">Match the columns from your file <code className="bg-gray-100 p-1 rounded">{file?.name}</code> to PropStream's fields.</p>
            <div className="space-y-3 bg-gray-50 p-4 rounded-lg border border-gray-200">
              {['Property Name', 'Address', 'Unit Count', 'Occupancy Rate'].map((field, i) => (
                <div key={field} className="flex items-center gap-4 p-2 bg-white rounded border">
                  <span className="flex-1 font-medium text-sm text-gray-800">{field}</span>
                  <ArrowRight className="w-4 h-4 text-gray-400" />
                  <select className="flex-1 bg-white border border-gray-300 rounded p-1 text-sm">
                    <option>Column {i + 1}</option>
                    <option>Column A</option>
                    <option>Column B</option>
                  </select>
                </div>
              ))}
            </div>
          </div>
        );
      case 3:
        return (
          <div className="animate-fadeIn">
            <h3 className="font-bold text-lg mb-4">Step 3: Validate Data</h3>
            <p className="text-sm text-gray-500 mb-4">We've checked your file. 3 new properties will be created. Please review before importing.</p>
            <div className="border rounded-lg overflow-hidden">
               <table className="w-full text-left text-sm">
                  <thead className="bg-gray-100">
                     <tr>
                        <th className="p-2">Property Name</th>
                        <th className="p-2">Address</th>
                        <th className="p-2">Units</th>
                        <th className="p-2">Status</th>
                     </tr>
                  </thead>
                  <tbody>
                     <tr className="border-t">
                        <td className="p-2">Sunset Heights</td>
                        <td className="p-2">1240 Sunset Blvd...</td>
                        <td className="p-2">24</td>
                        <td className="p-2"><CheckCircle className="w-4 h-4 text-green-500" /></td>
                     </tr>
                     <tr className="border-t">
                        <td className="p-2">The Highland Lofts</td>
                        <td className="p-2">88 Highland Ave...</td>
                        <td className="p-2">12</td>
                        <td className="p-2"><CheckCircle className="w-4 h-4 text-green-500" /></td>
                     </tr>
                  </tbody>
               </table>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="flex flex-col items-center justify-center py-12 text-center animate-fadeIn">
             <Loader2 className="w-12 h-12 text-indigo-600 animate-spin mb-4" />
             <h3 className="font-bold text-lg">Importing...</h3>
             <p className="text-gray-500 text-sm">Your data is being added to the system.</p>
          </div>
        )
    }
  };

  const getJobStatus = (status: DataImportJob['status']) => {
    switch (status) {
      case 'Completed': return { color: 'bg-green-100 text-green-700', icon: <CheckCircle className="w-3 h-3" /> };
      case 'Failed': return { color: 'bg-red-100 text-red-700', icon: <XCircle className="w-3 h-3" /> };
      default: return { color: 'bg-yellow-100 text-yellow-700', icon: <Loader2 className="w-3 h-3 animate-spin" /> };
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn h-full flex flex-col">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">Data Import Center</h2>
        <p className="text-gray-500">Bulk upload properties, tenants, and vendors via CSV.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex-1">
        {renderStepContent()}
        {step > 1 && step < 4 && (
          <div className="mt-6 flex justify-end gap-3">
             <button onClick={() => setStep(prev => (prev - 1) as any)} className="px-4 py-2 text-gray-600 font-bold hover:bg-gray-100 rounded-lg">Back</button>
             <button onClick={handleProcessStep} className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 shadow-sm" disabled={isProcessing}>
               {isProcessing ? 'Processing...' : step === 3 ? 'Finalize Import' : 'Continue'}
             </button>
          </div>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <h3 className="p-4 font-bold text-gray-800 border-b border-gray-100">Import History</h3>
        <div className="overflow-x-auto">
           <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                 <tr>
                    <th className="px-4 py-2">File Name</th>
                    <th className="px-4 py-2">Type</th>
                    <th className="px-4 py-2">Records</th>
                    <th className="px-4 py-2">Status</th>
                    <th className="px-4 py-2">Date</th>
                 </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                 {jobs.map(job => {
                    const status = getJobStatus(job.status);
                    return (
                       <tr key={job.id}>
                          <td className="px-4 py-3 font-medium">{job.fileName}</td>
                          <td className="px-4 py-3">{job.type}</td>
                          <td className="px-4 py-3">{job.recordCount}</td>
                          <td className="px-4 py-3">
                             <span className={`px-2 py-1 rounded text-xs font-bold inline-flex items-center gap-1 ${status.color}`}>
                                {status.icon} {job.status}
                             </span>
                             {job.errors > 0 && <span className="text-red-500 text-xs ml-2">({job.errors} errors)</span>}
                          </td>
                          <td className="px-4 py-3 text-gray-500">{new Date(job.submittedAt).toLocaleDateString()}</td>
                       </tr>
                    );
                 })}
              </tbody>
           </table>
        </div>
      </div>
    </div>
  );
};