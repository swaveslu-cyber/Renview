import React, { useState, useEffect, useRef } from 'react';
import { X, Sparkles, Loader2, AlertCircle, Mic, MicOff, Camera, Image as ImageIcon, Trash2 } from 'lucide-react';
import { analyzeTicketWithAI, AIAnalysisResult } from '../services/aiService';
import { Ticket } from '../types';
import { MOCK_PROPERTIES as PROPERTIES } from '../constants';

interface TicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (ticket: Omit<Ticket, 'id' | 'createdAt'>) => void;
  initialData?: Partial<Ticket>;
}

export const TicketModal: React.FC<TicketModalProps> = ({ isOpen, onClose, onSubmit, initialData }) => {
  const [description, setDescription] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState<AIAnalysisResult | null>(null);
  
  // Voice State
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  // Image State
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form State
  const [propertyId, setPropertyId] = useState(PROPERTIES[0]?.id || '');
  const [unitId, setUnitId] = useState('');
  const [tenantName, setTenantName] = useState('');
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Ticket['priority']>('Low');
  const [category, setCategory] = useState<Ticket['category']>('General');

  // Load Initial Data if provided
  useEffect(() => {
    if (isOpen && initialData) {
      if (initialData.propertyId) setPropertyId(initialData.propertyId);
      if (initialData.unitId) setUnitId(initialData.unitId);
      if (initialData.tenantName) setTenantName(initialData.tenantName);
      if (initialData.title) setTitle(initialData.title);
      if (initialData.description) setDescription(initialData.description);
      if (initialData.priority) setPriority(initialData.priority);
      if (initialData.category) setCategory(initialData.category);
    }
  }, [isOpen, initialData]);

  // Initialize Speech Recognition
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // @ts-ignore
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = false;
        recognitionRef.current.lang = 'en-US';

        recognitionRef.current.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setDescription((prev) => prev + (prev ? ' ' : '') + transcript);
          setIsListening(false);
          // Auto-trigger AI analysis after voice input
          setTimeout(() => handleAIAnalyze(transcript), 500);
        };

        recognitionRef.current.onerror = (event: any) => {
          console.error('Speech recognition error', event.error);
          setIsListening(false);
        };

        recognitionRef.current.onend = () => {
          setIsListening(false);
        };
      }
    }
  }, []);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setSelectedImage(base64String);
        // Auto-analyze immediately upon image upload
        handleAIAnalyze(undefined, base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setSelectedImage(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  if (!isOpen) return null;

  const handleAIAnalyze = async (textOverride?: string, imageOverride?: string) => {
    const textToAnalyze = textOverride || description;
    const imageToAnalyze = imageOverride || selectedImage;
    
    // Allow analysis if there is EITHER text OR an image
    if (!textToAnalyze && !imageToAnalyze) return;
    
    setIsAnalyzing(true);
    const result = await analyzeTicketWithAI(textToAnalyze, imageToAnalyze || undefined);
    setIsAnalyzing(false);
    
    if (result) {
      setAnalysis(result);
      // Auto-fill fields based on AI
      setTitle(result.summary || 'Maintenance Request'); // Use a fallback title if AI doesn't provide one
      setPriority(result.priority);
      setCategory(result.category);
      // If we analyzed an image but had no description, we could update description, 
      // but let's leave it to the user to add details.
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      title: title || 'Maintenance Request',
      description: description + (selectedImage ? ' [Image Attached]' : ''),
      propertyId,
      unitId,
      tenantName,
      status: 'New',
      priority,
      category,
      aiAnalysis: analysis ? {
        confidence: 0.9, // Mock confidence
        suggestedAction: analysis.suggestedAction,
        estimatedCost: analysis.estimatedCost,
        summary: analysis.summary // Include summary if available
      } : undefined
    });
    // Reset
    setDescription('');
    setSelectedImage(null);
    setAnalysis(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b flex justify-between items-center bg-gray-50">
          <h2 className="text-xl font-bold text-gray-800">New Maintenance Ticket</h2>
          <button onClick={onClose} className="p-1 hover:bg-gray-200 rounded-full transition">
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto">
          <form id="ticket-form" onSubmit={handleSubmit} className="space-y-6">
            
            {/* AI Input Section */}
            <div className={`bg-indigo-50 p-4 rounded-lg border transition-all ${isListening ? 'border-red-400 ring-2 ring-red-100' : 'border-indigo-100'}`}>
              
              <div className="flex justify-between items-center mb-3">
                <label className="block text-sm font-semibold text-indigo-900">
                  Describe the issue or upload a photo
                </label>
                <div className="flex gap-2">
                   {recognitionRef.current && (
                    <button 
                      type="button"
                      onClick={toggleListening}
                      className={`flex items-center gap-1 text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-full transition ${
                        isListening ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-white text-indigo-600 border border-indigo-200 hover:bg-indigo-100'
                      }`}
                    >
                      {isListening ? (
                        <><Mic className="w-3 h-3" /> Listening...</>
                      ) : (
                        <><Mic className="w-3 h-3" /> Voice</>
                      )}
                    </button>
                   )}
                   <button
                     type="button"
                     onClick={() => fileInputRef.current?.click()}
                     className="flex items-center gap-1 text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-full bg-white text-indigo-600 border border-indigo-200 hover:bg-indigo-100 transition"
                   >
                     <Camera className="w-3 h-3" /> Photo
                   </button>
                   <input 
                      type="file" 
                      ref={fileInputRef} 
                      className="hidden" 
                      accept="image/*"
                      onChange={handleImageUpload} 
                   />
                </div>
              </div>
              
              {/* Image Preview */}
              {selectedImage && (
                <div className="mb-3 relative group w-fit">
                   <img src={selectedImage} alt="Preview" className="h-32 w-auto rounded-lg border border-indigo-200 shadow-sm" />
                   <button 
                      type="button"
                      onClick={removeImage}
                      className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition hover:bg-red-600"
                   >
                     <Trash2 className="w-3 h-3" />
                   </button>
                </div>
              )}

              <div className="relative">
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={isListening ? "Listening..." : "Describe the problem manually..."}
                  className="w-full p-3 rounded-md border-indigo-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 min-h-[80px] bg-white/50 backdrop-blur-sm"
                />
                {isListening && (
                  <div className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-[2px] rounded-md pointer-events-none">
                    <div className="flex flex-col items-center gap-2">
                      <div className="relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <div className="relative inline-flex rounded-full h-12 w-12 bg-red-500 items-center justify-center text-white">
                           <Mic className="w-6 h-6" />
                        </div>
                      </div>
                      <p className="text-sm font-bold text-gray-600">Speak clearly...</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-3 flex justify-between items-center">
                <p className="text-xs text-indigo-400 italic">
                   {isAnalyzing ? "AI is analyzing your input..." : "Tip: Uploading a photo helps AI accurately triage the issue."}
                </p>
                <button
                  type="button"
                  onClick={() => handleAIAnalyze()}
                  disabled={(!description && !selectedImage) || isAnalyzing || isListening}
                  className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 transition shadow-sm"
                >
                  {isAnalyzing ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> Analyzing...</>
                  ) : (
                    <><Sparkles className="w-4 h-4" /> Analyze</>
                  )}
                </button>
              </div>
            </div>

            {/* AI Results Preview */}
            {analysis && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4 animate-fadeIn">
                <h4 className="text-sm font-bold text-green-800 mb-2 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-green-600" /> AI Analysis Result
                </h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500 block">Suggested Priority</span>
                    <span className={`font-semibold ${
                      analysis.priority === 'Emergency' ? 'text-red-600' : 
                      analysis.priority === 'High' ? 'text-orange-600' : 'text-gray-800'
                    }`}>{analysis.priority}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block">Category</span>
                    <span className="font-semibold text-gray-800">{analysis.category}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-gray-500 block">Suggested Action</span>
                    <span className="text-gray-800">{analysis.suggestedAction}</span>
                  </div>
                  <div className="col-span-2">
                    <span className="text-gray-500 block">Est. Cost</span>
                    <span className="text-gray-800">{analysis.estimatedCost}</span>
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Property</label>
                <select 
                  className="w-full border rounded-md p-2 bg-white"
                  value={propertyId}
                  onChange={(e) => setPropertyId(e.target.value)}
                >
                  {PROPERTIES.map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
               </div>
               <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Unit #</label>
                <input 
                  type="text" 
                  className="w-full border rounded-md p-2" 
                  value={unitId}
                  onChange={(e) => setUnitId(e.target.value)}
                  placeholder="e.g., 204"
                  required
                />
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Ticket Title</label>
                <input 
                  type="text" 
                  className="w-full border rounded-md p-2" 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Auto-filled by AI..."
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tenant Name</label>
                <input 
                  type="text" 
                  className="w-full border rounded-md p-2" 
                  value={tenantName}
                  onChange={(e) => setTenantName(e.target.value)}
                  placeholder="John Doe"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                <select 
                  className="w-full border rounded-md p-2 bg-white"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as Ticket['priority'])}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                  <option value="Emergency">Emergency</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select 
                  className="w-full border rounded-md p-2 bg-white"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as Ticket['category'])}
                >
                  <option value="General">General</option>
                  <option value="Plumbing">Plumbing</option>
                  <option value="Electrical">Electrical</option>
                  <option value="HVAC">HVAC</option>
                  <option value="Appliance">Appliance</option>
                  <option value="Structural">Structural</option>
                </select>
              </div>
            </div>

          </form>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 border-t flex justify-end gap-3">
          <button 
            type="button" 
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 font-medium hover:bg-gray-100 transition"
          >
            Cancel
          </button>
          <button 
            type="submit" 
            form="ticket-form"
            className="px-6 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 shadow-sm transition"
          >
            Create Ticket
          </button>
        </div>

      </div>
    </div>
  );
};