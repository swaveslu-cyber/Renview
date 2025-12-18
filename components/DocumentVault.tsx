import React, { useState } from 'react';
import { Document, Property } from '../types';
import { 
  FileText, 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  Search, 
  Filter, 
  Download, 
  MoreVertical,
  Upload,
  FolderOpen,
  Sparkles,
  X,
  Loader2,
  Calendar,
  Users
} from 'lucide-react';
import { analyzeDocument, AIDocumentAnalysis } from '../services/aiService';

interface DocumentVaultProps {
  documents: Document[];
  properties: Property[];
}

export const DocumentVault: React.FC<DocumentVaultProps> = ({ documents, properties }) => {
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [filterProperty, setFilterProperty] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Analysis State
  const [analyzingDocId, setAnalyzingDocId] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AIDocumentAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Derived State
  const expiringCount = documents.filter(d => d.status === 'Expiring Soon').length;
  const expiredCount = documents.filter(d => d.status === 'Expired').length;

  const filteredDocs = documents.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || doc.category === filterCategory;
    const matchesProperty = filterProperty === 'All' || doc.propertyId === filterProperty;
    return matchesSearch && matchesCategory && matchesProperty;
  });

  const handleAnalyze = async (doc: Document) => {
    setAnalyzingDocId(doc.id);
    setIsAnalyzing(true);
    // Mock call based on file title since we don't have real file content in the demo
    const result = await analyzeDocument(doc.title, doc.category);
    setAnalysisResult(result);
    setIsAnalyzing(false);
  };

  const closeAnalysis = () => {
    setAnalyzingDocId(null);
    setAnalysisResult(null);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fadeIn">
      
      {/* Compliance Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
           <div className="p-3 bg-green-50 text-green-600 rounded-lg">
             <Shield className="w-8 h-8" />
           </div>
           <div>
             <p className="text-gray-500 text-sm font-medium">Compliance Score</p>
             <h3 className="text-2xl font-bold text-gray-800">92%</h3>
           </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 border-l-4 border-l-orange-400">
           <div className="p-3 bg-orange-50 text-orange-600 rounded-lg">
             <AlertTriangle className="w-8 h-8" />
           </div>
           <div>
             <p className="text-gray-500 text-sm font-medium">Expiring Soon</p>
             <h3 className="text-2xl font-bold text-gray-800">{expiringCount} Docs</h3>
           </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 border-l-4 border-l-red-500">
           <div className="p-3 bg-red-50 text-red-600 rounded-lg">
             <AlertTriangle className="w-8 h-8" />
           </div>
           <div>
             <p className="text-gray-500 text-sm font-medium">Expired / Missing</p>
             <h3 className="text-2xl font-bold text-gray-800">{expiredCount} Docs</h3>
           </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row min-h-[500px]">
        
        {/* Sidebar Filters */}
        <div className="w-full md:w-64 p-6 border-r border-gray-100 flex flex-col gap-6 bg-gray-50/50">
           <div>
             <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-lg font-bold shadow-sm transition flex items-center justify-center gap-2 mb-6">
               <Upload className="w-4 h-4" /> Upload Document
             </button>
             
             <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Folders</h4>
             <nav className="space-y-1">
                {['All', 'Lease', 'Insurance', 'Compliance', 'Deed', 'Financial'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setFilterCategory(cat)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition ${
                      filterCategory === cat ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <FolderOpen className={`w-4 h-4 ${filterCategory === cat ? 'text-indigo-500' : 'text-gray-400'}`} />
                    {cat}
                  </button>
                ))}
             </nav>
           </div>

           <div>
             <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Properties</h4>
             <select 
               value={filterProperty}
               onChange={(e) => setFilterProperty(e.target.value)}
               className="w-full border border-gray-200 rounded-lg p-2 text-sm bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
             >
               <option value="All">All Properties</option>
               {properties.map(p => (
                 <option key={p.id} value={p.id}>{p.name}</option>
               ))}
             </select>
           </div>
        </div>

        {/* Document List */}
        <div className="flex-1 p-6 flex flex-col">
           <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-gray-800">{filterCategory} Documents</h3>
              <div className="relative">
                 <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                 <input 
                   type="text" 
                   placeholder="Search files..." 
                   value={searchTerm}
                   onChange={(e) => setSearchTerm(e.target.value)}
                   className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 w-64"
                 />
              </div>
           </div>

           <div className="overflow-y-auto">
              <table className="w-full text-left border-collapse">
                 <thead>
                    <tr className="bg-gray-50 border-b border-gray-100 text-xs text-gray-500 uppercase">
                       <th className="px-4 py-3 font-semibold">Name</th>
                       <th className="px-4 py-3 font-semibold">Date Added</th>
                       <th className="px-4 py-3 font-semibold">Expiry</th>
                       <th className="px-4 py-3 font-semibold">Status</th>
                       <th className="px-4 py-3 font-semibold text-right">Action</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-100">
                    {filteredDocs.map(doc => (
                       <tr key={doc.id} className="hover:bg-gray-50 transition group">
                          <td className="px-4 py-3">
                             <div className="flex items-center gap-3">
                                <div className="p-2 bg-gray-100 rounded text-gray-500">
                                   <FileText className="w-5 h-5" />
                                </div>
                                <div>
                                   <p className="text-sm font-medium text-gray-900">{doc.title}</p>
                                   <p className="text-xs text-gray-500">{doc.size} • {doc.type}</p>
                                </div>
                             </div>
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-600">
                             {new Date(doc.uploadDate).toLocaleDateString()}
                          </td>
                          <td className="px-4 py-3 text-sm text-gray-600">
                             {doc.expiryDate ? new Date(doc.expiryDate).toLocaleDateString() : '-'}
                          </td>
                          <td className="px-4 py-3">
                             <span className={`px-2 py-1 rounded-full text-xs font-bold uppercase ${
                                doc.status === 'Valid' ? 'bg-green-100 text-green-700' :
                                doc.status === 'Expiring Soon' ? 'bg-orange-100 text-orange-700' :
                                'bg-red-100 text-red-700'
                             }`}>
                                {doc.status}
                             </span>
                          </td>
                          <td className="px-4 py-3 text-right">
                             <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition">
                                <button 
                                  onClick={() => handleAnalyze(doc)}
                                  className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition" 
                                  title="Analyze with AI"
                                >
                                   <Sparkles className="w-4 h-4" />
                                </button>
                                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition" title="Download">
                                   <Download className="w-4 h-4" />
                                </button>
                                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition">
                                   <MoreVertical className="w-4 h-4" />
                                </button>
                             </div>
                          </td>
                       </tr>
                    ))}
                 </tbody>
              </table>
              {filteredDocs.length === 0 && (
                 <div className="text-center py-12 text-gray-400">
                    No documents found.
                 </div>
              )}
           </div>
        </div>
      </div>

      {/* AI Analysis Modal */}
      {analyzingDocId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
           <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[85vh]">
              <div className="p-5 border-b border-gray-100 bg-indigo-50 flex justify-between items-center">
                 <h3 className="font-bold text-indigo-900 flex items-center gap-2">
                   <Sparkles className="w-5 h-5" /> Document Intelligence
                 </h3>
                 <button onClick={closeAnalysis} className="text-indigo-400 hover:text-indigo-700">
                   <X className="w-5 h-5" />
                 </button>
              </div>
              
              <div className="p-6 overflow-y-auto">
                 {isAnalyzing ? (
                    <div className="flex flex-col items-center justify-center py-12">
                       <Loader2 className="w-12 h-12 text-indigo-600 animate-spin mb-4" />
                       <p className="text-gray-600 font-medium">Reading document...</p>
                       <p className="text-xs text-gray-400 mt-2">Extracting dates, entities, and summary.</p>
                    </div>
                 ) : analysisResult ? (
                    <div className="space-y-6 animate-fadeIn">
                       <div>
                          <span className="text-xs font-bold text-gray-400 uppercase tracking-wide">Document Type</span>
                          <h2 className="text-xl font-bold text-gray-900">{analysisResult.type}</h2>
                          <div className={`mt-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${
                             analysisResult.status === 'Valid' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                          }`}>
                             {analysisResult.status}
                          </div>
                       </div>

                       <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-700 leading-relaxed border border-gray-200">
                          {analysisResult.summary}
                       </div>

                       <div className="grid grid-cols-2 gap-4">
                          <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
                             <h4 className="text-blue-900 font-bold text-xs uppercase mb-2 flex items-center gap-1">
                                <Calendar className="w-3 h-3" /> Key Dates
                             </h4>
                             <ul className="text-sm text-blue-800 space-y-1">
                                {analysisResult.keyDates.map((d, i) => <li key={i}>{d}</li>)}
                             </ul>
                          </div>
                          <div className="bg-purple-50 p-3 rounded-lg border border-purple-100">
                             <h4 className="text-purple-900 font-bold text-xs uppercase mb-2 flex items-center gap-1">
                                <Users className="w-3 h-3" /> Entities
                             </h4>
                             <ul className="text-sm text-purple-800 space-y-1">
                                {analysisResult.entities.map((e, i) => <li key={i}>{e}</li>)}
                             </ul>
                          </div>
                       </div>
                    </div>
                 ) : (
                    <p className="text-red-500 text-center">Analysis failed. Please try again.</p>
                 )}
              </div>
              
              {!isAnalyzing && (
                 <div className="p-4 border-t border-gray-100 bg-gray-50 text-right">
                    <button onClick={closeAnalysis} className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50 text-gray-700">
                       Close
                    </button>
                 </div>
              )}
           </div>
        </div>
      )}

    </div>
  );
};