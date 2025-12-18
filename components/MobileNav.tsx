
import React from 'react';
import { 
  LayoutDashboard, 
  MessageSquare, 
  Building, 
  Wrench, 
  Users, 
  CreditCard, 
  Settings, 
  Smile,
  FileText
} from 'lucide-react';

interface MobileNavProps {
  currentView: string;
  userRole: 'Manager' | 'Owner' | 'Tenant' | 'Contractor' | 'New Tenant';
  onNavigate: (view: any) => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ currentView, userRole, onNavigate }) => {
  
  const NavButton = ({ view, icon: Icon, label }: { view: string, icon: any, label: string }) => (
    <button 
      onClick={() => onNavigate(view)}
      className={`flex flex-col items-center justify-center w-full h-full gap-1 ${
        currentView === view ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-600'
      }`}
    >
      <Icon className={`w-6 h-6 ${currentView === view ? 'fill-indigo-100' : ''}`} />
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 h-16 pb-safe z-40 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      <div className="flex justify-around items-center h-full px-2">
        
        {userRole === 'Manager' && (
          <>
            <NavButton view="dashboard" icon={LayoutDashboard} label="Home" />
            <NavButton view="properties" icon={Building} label="Props" />
            <NavButton view="maintenance" icon={Wrench} label="Tickets" />
            <NavButton view="messages" icon={MessageSquare} label="Chat" />
            <NavButton view="leasing" icon={Users} label="Leasing" />
          </>
        )}

        {userRole === 'Tenant' && (
          <>
            <NavButton view="dashboard" icon={LayoutDashboard} label="Home" />
            <NavButton view="payments" icon={CreditCard} label="Pay" />
            <NavButton view="community" icon={Smile} label="Social" />
            <NavButton view="messages" icon={MessageSquare} label="Chat" />
            <NavButton view="settings" icon={Settings} label="More" />
          </>
        )}

        {userRole === 'Contractor' && (
          <>
            <NavButton view="jobs" icon={Wrench} label="Jobs" />
            <NavButton view="messages" icon={MessageSquare} label="Chat" />
            <NavButton view="earnings" icon={CreditCard} label="Wallet" />
            <NavButton view="settings" icon={Settings} label="Settings" />
          </>
        )}

        {userRole === 'Owner' && (
          <>
            <NavButton view="dashboard" icon={LayoutDashboard} label="Overview" />
            <NavButton view="financials" icon={CreditCard} label="Finance" />
            <NavButton view="properties" icon={Building} label="Props" />
            <NavButton view="documents" icon={FileText} label="Docs" />
          </>
        )}

      </div>
    </div>
  );
};
