import React, { useEffect } from 'react';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastMessage {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
}

interface ToastContainerProps {
  toasts: ToastMessage[];
  onRemove: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onRemove }) => {
  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 pointer-events-none">
      {toasts.map(toast => (
        <ToastItem key={toast.id} toast={toast} onRemove={onRemove} />
      ))}
    </div>
  );
};

const ToastItem: React.FC<{ toast: ToastMessage; onRemove: (id: string) => void }> = ({ toast, onRemove }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onRemove(toast.id);
    }, 4000);
    return () => clearTimeout(timer);
  }, [toast.id, onRemove]);

  const getIcon = () => {
    switch (toast.type) {
      case 'success': return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'error': return <AlertCircle className="w-5 h-5 text-red-500" />;
      default: return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  const getStyles = () => {
    switch (toast.type) {
      case 'success': return 'bg-white border-green-100 shadow-green-100';
      case 'error': return 'bg-white border-red-100 shadow-red-100';
      default: return 'bg-white border-blue-100 shadow-blue-100';
    }
  };

  return (
    <div className={`pointer-events-auto w-80 p-4 rounded-xl border shadow-lg flex items-start gap-3 animate-slideInRight ${getStyles()}`}>
      <div className="mt-0.5 shrink-0">
        {getIcon()}
      </div>
      <div className="flex-1">
        <h4 className="text-sm font-bold text-gray-800">{toast.title}</h4>
        {toast.message && <p className="text-xs text-gray-500 mt-1">{toast.message}</p>}
      </div>
      <button 
        onClick={() => onRemove(toast.id)}
        className="text-gray-400 hover:text-gray-600 transition"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};