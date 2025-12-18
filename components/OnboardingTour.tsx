import React, { useState, useEffect, useRef } from 'react';
import { OnboardingStep } from '../types';
import { X, ChevronRight, ChevronLeft, Sparkles } from 'lucide-react';

interface OnboardingTourProps {
  steps: OnboardingStep[];
  onComplete: () => void;
}

export const OnboardingTour: React.FC<OnboardingTourProps> = ({ steps, onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [showWelcome, setShowWelcome] = useState(true);
  const tooltipRef = useRef<HTMLDivElement>(null);

  const step = steps[currentStep];
  const targetElement = document.getElementById(step.targetId);

  useEffect(() => {
    if (showWelcome) return;
    
    if (targetElement) {
      targetElement.style.position = 'relative';
      targetElement.style.zIndex = '101';
      
      // Create and append a highlight overlay
      const highlight = document.createElement('div');
      highlight.id = 'tour-highlight';
      highlight.className = 'fixed inset-0 bg-black/50 z-[100] transition-all duration-300';
      
      const rect = targetElement.getBoundingClientRect();
      highlight.style.clipPath = `polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${rect.left}px ${rect.top}px, ${rect.left}px ${rect.bottom}px, ${rect.right}px ${rect.bottom}px, ${rect.right}px ${rect.top}px, ${rect.left}px ${rect.top}px)`;
      
      document.body.appendChild(highlight);

      return () => {
        targetElement.style.zIndex = '';
        const existingHighlight = document.getElementById('tour-highlight');
        if (existingHighlight) {
          document.body.removeChild(existingHighlight);
        }
      };
    }
  }, [currentStep, targetElement, showWelcome]);
  
  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };
  
  if (showWelcome) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-fadeIn">
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-8 text-center">
           <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
             <Sparkles className="w-8 h-8" />
           </div>
           <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome to PropStream!</h2>
           <p className="text-gray-500 mb-6">Let's take a quick tour to show you the key features of your new dashboard.</p>
           <div className="flex gap-3">
             <button onClick={onComplete} className="flex-1 px-4 py-2 border border-gray-300 rounded-md text-gray-700 font-medium hover:bg-gray-100 transition">
               Skip Tour
             </button>
             <button onClick={() => setShowWelcome(false)} className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-md font-medium hover:bg-indigo-700 shadow-sm transition">
               Start Tour
             </button>
           </div>
        </div>
      </div>
    );
  }
  
  if (!targetElement) return null; // Wait for element to be in DOM

  const rect = targetElement.getBoundingClientRect();
  const tooltipPos = {
    top: rect.bottom + 10,
    left: rect.left,
  };

  return (
    <div
      ref={tooltipRef}
      className="fixed z-[102] w-72 bg-white rounded-lg shadow-2xl p-4 animate-fadeIn"
      style={tooltipPos}
    >
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="font-bold text-gray-900">{step.title}</h3>
          <span className="text-xs text-gray-400">{currentStep + 1} / {steps.length}</span>
        </div>
        <button onClick={onComplete} className="p-1 text-gray-400 hover:text-gray-600"><X className="w-4 h-4" /></button>
      </div>

      <p className="text-sm text-gray-600 mb-4">{step.content}</p>

      <div className="flex justify-between items-center">
        <button 
          onClick={handlePrev}
          disabled={currentStep === 0}
          className="text-xs font-bold text-gray-500 hover:text-gray-800 disabled:opacity-50"
        >
          Previous
        </button>
        <button 
          onClick={handleNext}
          className="bg-indigo-600 text-white px-4 py-1.5 rounded-md text-sm font-medium hover:bg-indigo-700"
        >
          {currentStep === steps.length - 1 ? 'Finish' : 'Next'}
        </button>
      </div>
    </div>
  );
};
