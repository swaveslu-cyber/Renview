import React, { useState } from 'react';
import { X, Star, ThumbsUp } from 'lucide-react';
import { Ticket } from '../types';

interface RateServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  ticket: Ticket;
  onSubmit: (rating: number, review: string) => void;
}

export const RateServiceModal: React.FC<RateServiceModalProps> = ({ 
  isOpen, 
  onClose, 
  ticket, 
  onSubmit 
}) => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [review, setReview] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(rating, review);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col">
        
        <div className="bg-white p-6 border-b border-gray-100 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Rate Service</h2>
            <p className="text-sm text-gray-500">How was the service provided?</p>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8">
          
          <div className="text-center mb-8">
             <div className="w-16 h-16 bg-indigo-50 rounded-full mx-auto flex items-center justify-center mb-3">
               <ThumbsUp className="w-8 h-8 text-indigo-600" />
             </div>
             <h3 className="font-bold text-gray-800 text-lg mb-1">{ticket.assignedTo}</h3>
             <p className="text-sm text-gray-500">Service for: {ticket.title}</p>
          </div>

          <div className="flex justify-center gap-2 mb-8">
             {[1, 2, 3, 4, 5].map((star) => (
               <button
                 key={star}
                 type="button"
                 onClick={() => setRating(star)}
                 onMouseEnter={() => setHoverRating(star)}
                 onMouseLeave={() => setHoverRating(0)}
                 className="p-1 transition transform hover:scale-110"
               >
                 <Star 
                   className={`w-10 h-10 ${
                     star <= (hoverRating || rating) 
                       ? 'text-yellow-400 fill-yellow-400' 
                       : 'text-gray-200'
                   }`} 
                 />
               </button>
             ))}
          </div>

          <div className="mb-6">
             <label className="block text-sm font-bold text-gray-700 mb-2">Leave a review (optional)</label>
             <textarea 
               value={review}
               onChange={(e) => setReview(e.target.value)}
               className="w-full border border-gray-300 rounded-xl p-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none resize-none h-24"
               placeholder="The technician was on time and very helpful..."
             />
          </div>

          <button 
            type="submit"
            disabled={rating === 0}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-bold shadow-lg shadow-indigo-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Submit Rating
          </button>

        </form>

      </div>
    </div>
  );
};