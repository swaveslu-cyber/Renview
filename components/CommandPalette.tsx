
import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  ArrowRight, 
  Wrench, 
  Users, 
  CreditCard, 
  Building, 
  FileText, 
  Plus, 
  LayoutDashboard,
  Settings,
  LogOut,
  Calendar,
  MessageSquare,
  Package,
  Zap,
  Briefcase
} from 'lucide-react';
import { Ticket, Property } from '../types';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  actions: {
    onNavigate: (view: string) => void;
    onCreateTicket: () => void;
    onAddProperty: () => void;
    onAddVendor: () => void;
    onLogout: () => void;
  };
  data: {
    tickets: Ticket[];
    properties: Property[];
  };
}

type CommandItem = {
  id: string;
  label: string;
  group: 'Navigation' | 'Actions' | 'Properties' | 'Tickets';
  icon: React.ReactNode;
  action: () => void;
};

export const CommandPalette: React.FC<CommandPaletteProps> = ({ 
  isOpen, 
  onClose, 
  actions,
  data 
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Generate Items based on props
  const getItems = (): CommandItem[] => {
    const items: CommandItem[] = [];

    // 1. Navigation
    items.push(
      { id: 'nav-dash', label: 'Go to Dashboard', group: 'Navigation', icon: <LayoutDashboard className="w-4 h-4" />, action: () => actions.onNavigate('dashboard') },
      { id: 'nav-maint', label: 'Go to Maintenance', group: 'Navigation', icon: <Wrench className="w-4 h-4" />, action: () => actions.onNavigate('maintenance') },
      { id: 'nav-lease', label: 'Go to Leasing', group: 'Navigation', icon: <Users className="w-4 h-4" />, action: () => actions.onNavigate('leasing') },
      { id: 'nav-fin', label: 'Go to Financials', group: 'Navigation', icon: <CreditCard className="w-4 h-4" />, action: () => actions.onNavigate('financials') },
      { id: 'nav-msg', label: 'Go to Messages', group: 'Navigation', icon: <MessageSquare className="w-4 h-4" />, action: () => actions.onNavigate('messages') },
      { id: 'nav-cal', label: 'Go to Calendar', group: 'Navigation', icon: <Calendar className="w-4 h-4" />, action: () => actions.onNavigate('calendar') },
    );

    // 2. Global Actions
    items.push(
      { id: 'act-ticket', label: 'Create New Ticket', group: 'Actions', icon: <Plus className="w-4 h-4" />, action: actions.onCreateTicket },
      { id: 'act-prop', label: 'Add Property', group: 'Actions', icon: <Building className="w-4 h-4" />, action: actions.onAddProperty },
      { id: 'act-vend', label: 'Add Vendor', group: 'Actions', icon: <Briefcase className="w-4 h-4" />, action: actions.onAddVendor },
      { id: 'act-out', label: 'Log Out', group: 'Actions', icon: <LogOut className="w-4 h-4" />, action: actions.onLogout },
    );

    // 3. Properties (Dynamic)
    data.properties.forEach(p => {
      items.push({
        id: `prop-${p.id}`,
        label: p.name,
        group: 'Properties',
        icon: <Building className="w-4 h-4" />,
        action: () => actions.onNavigate('properties') // In real app, deep link to property ID
      });
    });

    // 4. Tickets (Dynamic - Recent)
    data.tickets.slice(0, 5).forEach(t => {
      items.push({
        id: `ticket-${t.id}`,
        label: `${t.title} (Unit ${t.unitId})`,
        group: 'Tickets',
        icon: <Wrench className="w-4 h-4" />,
        action: () => actions.onNavigate('maintenance') // In real app, open ticket detail
      });
    });

    return items;
  };

  const allItems = getItems();
  const filteredItems = allItems.filter(item => 
    item.label.toLowerCase().includes(query.toLowerCase()) || 
    item.group.toLowerCase().includes(query.toLowerCase())
  );

  // Keyboard Handling
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % filteredItems.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filteredItems.length) % filteredItems.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredItems[selectedIndex]) {
          filteredItems[selectedIndex].action();
          onClose();
        }
      } else if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredItems, selectedIndex, onClose]);

  // Reset index on search
  useEffect(() => setSelectedIndex(0), [query]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[20vh] bg-black/40 backdrop-blur-sm px-4 transition-opacity">
      <div className="w-full max-w-xl bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col animate-scaleIn border border-gray-200">
        
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100">
          <Search className="w-5 h-5 text-gray-400" />
          <input
            ref={inputRef}
            type="text"
            className="flex-1 text-lg outline-none text-gray-800 placeholder-gray-400"
            placeholder="Type a command or search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="text-xs font-medium text-gray-400 border border-gray-200 rounded px-1.5 py-0.5">
            ESC
          </div>
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto py-2" ref={listRef}>
          {filteredItems.length > 0 ? (
            <>
              {/* Grouping Logic can be added here, simpler flat list for now */}
              {filteredItems.map((item, index) => (
                <div
                  key={item.id}
                  onClick={() => { item.action(); onClose(); }}
                  onMouseEnter={() => setSelectedIndex(index)}
                  className={`px-4 py-3 flex items-center gap-3 cursor-pointer transition-colors ${
                    index === selectedIndex ? 'bg-indigo-50 border-l-4 border-indigo-600' : 'border-l-4 border-transparent'
                  }`}
                >
                  <div className={`p-2 rounded-lg ${
                    index === selectedIndex ? 'bg-white text-indigo-600 shadow-sm' : 'bg-gray-100 text-gray-500'
                  }`}>
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <div className={`text-sm font-medium ${index === selectedIndex ? 'text-indigo-900' : 'text-gray-700'}`}>
                      {item.label}
                    </div>
                    <div className="text-xs text-gray-400">
                      {item.group}
                    </div>
                  </div>
                  {index === selectedIndex && (
                    <ArrowRight className="w-4 h-4 text-indigo-400" />
                  )}
                </div>
              ))}
            </>
          ) : (
            <div className="py-12 text-center text-gray-400">
              <p>No results found.</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2 bg-gray-50 border-t border-gray-100 flex justify-between text-xs text-gray-400">
          <div className="flex gap-4">
            <span><strong>↑↓</strong> to navigate</span>
            <span><strong>↵</strong> to select</span>
          </div>
          <span>PropStream Command</span>
        </div>

      </div>
    </div>
  );
};
