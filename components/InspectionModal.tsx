import React, { useState, useRef } from 'react';
import { X, CheckCircle, AlertTriangle, Camera, ChevronRight, Check, Loader2, Edit3 } from 'lucide-react';
import { Inspection, InspectionItem } from '../types';
import { analyzeInspectionImage } from '../services/aiService';

interface InspectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  propertyId: string;
  unitId: string;
  onSubmit: (inspection: Inspection) => void;
}

const ROOMS = ['Kitchen', 'Living Room', 'Bedroom', 'Bathroom'];
const ITEMS_PER_ROOM = ['Walls', 'Flooring', 'Windows', 'Lighting', 'Doors'];

export const InspectionModal: React.FC<InspectionModalProps> = ({ 
  isOpen, 
  onClose, 
  propertyId, 
  unitId, 
  onSubmit 
}) => {
  const [currentRoomIndex, setCurrentRoomIndex] = useState(0);
  const [analyzingItemId, setAnalyzingItemId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [currentPhotoItem, setCurrentPhotoItem] = useState<string | null>(null);

  const [data, setData] = useState<Record<string, InspectionItem[]>>(() => {
    const initial: Record<string, InspectionItem[]> = {};
    ROOMS.forEach(room => {
      initial[room] = ITEMS_PER_ROOM.map((item, idx) => ({
        id: `${room}-${idx}`,
        name: item,
        status: 'Good',
        hasPhoto: false,
        notes: ''
      }));
    });
    return initial;
  });

  if (!isOpen) return null;

  const currentRoom = ROOMS[currentRoomIndex];
  const currentItems = data[currentRoom];

  const handleStatusChange = (itemId: string, status: 'Good' | 'Fair' | 'Damaged') => {
    setData(prev => ({
      ...prev,
      [currentRoom]: prev[currentRoom].map(item => 
        item.id === itemId ? { ...item, status } : item
      )
    }));
  };

  const handleNoteChange = (itemId: string, note: string) => {
    setData(prev => ({
      ...prev,
      [currentRoom]: prev[currentRoom].map(item => 
        item.id === itemId ? { ...item, notes: note } : item
      )
    }));
  };

  const triggerPhotoUpload = (itemId: string) => {
    setCurrentPhotoItem(itemId);
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && currentPhotoItem) {
      setAnalyzingItemId(currentPhotoItem);
      
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64 = reader.result as string;
        
        // AI Analysis
        const result = await analyzeInspectionImage(base64);
        
        setData(prev => ({
          ...prev,
          [currentRoom]: prev[currentRoom].map(item => 
            item.id === currentPhotoItem ? { 
              ...item, 
              hasPhoto: true, 
              status: result ? result.condition : item.status,
              notes: result ? result.issues : item.notes
            } : item
          )
        }));
        setAnalyzingItemId(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleNext = () => {
    if (currentRoomIndex < ROOMS.length - 1) {
      setCurrentRoomIndex(prev => prev + 1);
    } else {
      // Submit
      const inspection: Inspection = {
        id: Math.random().toString(36).substr(2, 9),
        propertyId,
        unitId,
        type: 'Move-In',
        date: new Date().toISOString(),
        inspector: 'Alex Morgan',
        status: 'Completed',
        items: data
      };
      onSubmit(inspection);
      onClose();
    }
  };

  const progress = ((currentRoomIndex + 1) / ROOMS.length) * 100;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="bg-white p-6 border-b border-gray-100 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Move-In Inspection</h2>
            <p className="text-gray-500 text-sm">Unit {unitId} • {currentRoom}</p>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="h-1 bg-gray-100 w-full">
          <div className="h-full bg-indigo-600 transition-all duration-300" style={{ width: `${progress}%` }}></div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1">
          <div className="space-y-4">
            {currentItems.map(item => (
              <div key={item.id} className={`p-4 bg-gray-50 rounded-xl border transition ${item.status === 'Damaged' ? 'border-red-200 bg-red-50' : 'border-gray-100'}`}>
                 <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className={`font-bold ${item.status === 'Damaged' ? 'text-red-900' : 'text-gray-800'}`}>{item.name}</h4>
                      <p className="text-xs text-gray-500">Condition Check</p>
                    </div>
                    
                    <div className="flex items-center gap-3">
                       <div className="flex bg-white rounded-lg border border-gray-200 p-1">
                          <button 
                            onClick={() => handleStatusChange(item.id, 'Good')}
                            className={`px-3 py-1.5 rounded-md text-xs font-bold transition ${
                              item.status === 'Good' ? 'bg-green-100 text-green-700' : 'text-gray-400 hover:bg-gray-50'
                            }`}
                          >
                            Good
                          </button>
                          <button 
                            onClick={() => handleStatusChange(item.id, 'Fair')}
                            className={`px-3 py-1.5 rounded-md text-xs font-bold transition ${
                              item.status === 'Fair' ? 'bg-yellow-100 text-yellow-700' : 'text-gray-400 hover:bg-gray-50'
                            }`}
                          >
                            Fair
                          </button>
                          <button 
                            onClick={() => handleStatusChange(item.id, 'Damaged')}
                            className={`px-3 py-1.5 rounded-md text-xs font-bold transition ${
                              item.status === 'Damaged' ? 'bg-red-100 text-red-700' : 'text-gray-400 hover:bg-gray-50'
                            }`}
                          >
                            Damaged
                          </button>
                       </div>

                       <button 
                         onClick={() => triggerPhotoUpload(item.id)}
                         disabled={analyzingItemId === item.id}
                         className={`p-2 rounded-lg border transition ${
                           item.hasPhoto ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-gray-200 text-gray-400 hover:border-gray-300'
                         }`}
                         title="Add Photo & Analyze"
                       >
                         {analyzingItemId === item.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Camera className="w-4 h-4" />}
                       </button>
                    </div>
                 </div>
                 
                 {/* Notes Area */}
                 <div className="relative">
                    <Edit3 className="w-3 h-3 absolute left-3 top-3 text-gray-400" />
                    <textarea 
                      value={item.notes || ''}
                      onChange={(e) => handleNoteChange(item.id, e.target.value)}
                      placeholder="Add notes or use AI photo analysis..."
                      className="w-full pl-8 pr-3 py-2 text-xs border border-gray-200 rounded-lg focus:ring-1 focus:ring-indigo-500 outline-none bg-white min-h-[40px] resize-none"
                    />
                 </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hidden File Input */}
        <input 
           type="file" 
           ref={fileInputRef} 
           className="hidden" 
           accept="image/*"
           onChange={handleFileChange} 
        />

        {/* Footer */}
        <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-between items-center">
           <div className="flex gap-1">
             {ROOMS.map((r, i) => (
               <div key={r} className={`w-2 h-2 rounded-full ${i === currentRoomIndex ? 'bg-indigo-600' : i < currentRoomIndex ? 'bg-indigo-300' : 'bg-gray-300'}`}></div>
             ))}
           </div>

           <div className="flex gap-3">
             <button 
               onClick={() => setCurrentRoomIndex(prev => Math.max(0, prev - 1))}
               disabled={currentRoomIndex === 0}
               className="px-4 py-2 text-gray-600 font-medium hover:bg-gray-200 rounded-lg disabled:opacity-50 transition"
             >
               Back
             </button>
             <button 
               onClick={handleNext}
               className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg shadow-lg shadow-indigo-200 transition flex items-center gap-2"
             >
               {currentRoomIndex === ROOMS.length - 1 ? (
                 <>Complete Inspection <CheckCircle className="w-4 h-4" /></>
               ) : (
                 <>Next Room <ChevronRight className="w-4 h-4" /></>
               )}
             </button>
           </div>
        </div>

      </div>
    </div>
  );
};