import React, { useState } from 'react';
import { Property, Ticket, Asset, Payment, Expense, Document, Applicant, TicketStatus } from '../types';
import { 
  ArrowLeft, 
  MapPin, 
  Users, 
  Wallet, 
  Wrench, 
  ClipboardList, 
  CreditCard, 
  ShieldCheck,
  Building
} from 'lucide-react';

import { MaintenanceBoard } from './MaintenanceBoard';
import { AssetManager } from './AssetManager';
import { Financials } from './Financials';
import { DocumentVault } from './DocumentVault';
import { LeasingCenter } from './LeasingCenter';

interface PropertyDetailProps {
  property: Property;
  tickets: Ticket[];
  assets: Asset[];
  payments: Payment[];
  expenses: Expense[];
  documents: Document[];
  applicants: Applicant[];
  onBack: () => void;
  onUpdateTicketStatus: (id: string, status: TicketStatus) => void;
  onTicketClick?: (ticket: Ticket) => void;
}

export const PropertyDetail: React.FC<PropertyDetailProps> = ({
  property,
  tickets,
  assets,
  payments,
  expenses,
  documents,
  applicants,
  onBack,
  onUpdateTicketStatus,
  onTicketClick
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'maintenance' | 'financials' | 'assets' | 'documents' | 'leasing'>('overview');

  // Filter Data for this specific property
  const pTickets = tickets.filter(t => t.propertyId === property.id);
  const pAssets = assets.filter(a => a.propertyId === property.id);
  const pPayments = payments.filter(p => p.propertyId === property.id);
  const pExpenses = expenses.filter(e => e.propertyId === property.id);
  const pDocuments = documents.filter(d => d.propertyId === property.id);
  const pApplicants = applicants.filter(a => a.propertyId === property.id);

  // Stats
  const openTickets = pTickets.filter(t => t.status !== 'Completed').length;
  const totalRevenue = pPayments.filter(p => p.status === 'Paid').reduce((sum, p) => sum + p.amount, 0);

  const TabButton = ({ id, label, icon: Icon }: { id: typeof activeTab, label: string, icon: any }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition ${
        activeTab === id 
          ? 'border-indigo-600 text-indigo-600 bg-indigo-50/50' 
          : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
      }`}
    >
      <Icon className="w-4 h-4" />
      {label}
    </button>
  );

  return (
    <div className="space-y-6 animate-fadeIn h-full flex flex-col">
      
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-20">
        <div className="px-6 py-4">
          <button 
            onClick={onBack}
            className="flex items-center gap-1 text-gray-500 hover:text-indigo-600 text-sm font-medium mb-4 transition"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Properties
          </button>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <img src={property.image} alt={property.name} className="w-16 h-16 rounded-lg object-cover shadow-sm" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{property.name}</h1>
                <p className="text-gray-500 flex items-center gap-1 text-sm">
                  <MapPin className="w-3 h-3" /> {property.address}
                </p>
              </div>
            </div>
            
            <div className="flex gap-4">
               <div className="bg-gray-50 px-4 py-2 rounded-lg border border-gray-100">
                 <p className="text-xs text-gray-500 uppercase font-bold">Occupancy</p>
                 <p className="text-xl font-bold text-gray-800">{property.occupancyRate}%</p>
               </div>
               <div className="bg-gray-50 px-4 py-2 rounded-lg border border-gray-100">
                 <p className="text-xs text-gray-500 uppercase font-bold">Revenue (Nov)</p>
                 <p className="text-xl font-bold text-green-600">${totalRevenue.toLocaleString()}</p>
               </div>
               <div className="bg-gray-50 px-4 py-2 rounded-lg border border-gray-100">
                 <p className="text-xs text-gray-500 uppercase font-bold">Open Tickets</p>
                 <p className={`text-xl font-bold ${openTickets > 0 ? 'text-orange-500' : 'text-gray-800'}`}>{openTickets}</p>
               </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 flex overflow-x-auto">
          <TabButton id="overview" label="Overview" icon={Building} />
          <TabButton id="maintenance" label="Maintenance" icon={Wrench} />
          <TabButton id="financials" label="Financials" icon={Wallet} />
          <TabButton id="assets" label="Assets" icon={ClipboardList} />
          <TabButton id="leasing" label="Leasing" icon={Users} />
          <TabButton id="documents" label="Documents" icon={ShieldCheck} />
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto px-6 pb-8">
        
        {activeTab === 'overview' && (
           <div className="max-w-4xl mx-auto py-8">
             <div className="bg-indigo-600 rounded-2xl p-8 text-white mb-8 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -translate-y-32 translate-x-16 blur-3xl"></div>
                <h2 className="text-3xl font-bold mb-2">Property Overview</h2>
                <p className="text-indigo-100 max-w-xl">
                  {property.name} is currently performing above average with a {property.occupancyRate}% occupancy rate. 
                  There are {openTickets} active maintenance tickets requiring attention.
                </p>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition cursor-pointer" onClick={() => setActiveTab('maintenance')}>
                   <div className="flex items-center gap-3 mb-4">
                     <div className="p-2 bg-orange-100 text-orange-600 rounded-lg"><Wrench className="w-6 h-6" /></div>
                     <h3 className="font-bold text-gray-800">Maintenance Health</h3>
                   </div>
                   <p className="text-gray-500 text-sm mb-4">
                     {openTickets} open tickets. The most recent issue involves plumbing in Unit 402.
                   </p>
                   <span className="text-indigo-600 text-sm font-medium">View Board &rarr;</span>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition cursor-pointer" onClick={() => setActiveTab('leasing')}>
                   <div className="flex items-center gap-3 mb-4">
                     <div className="p-2 bg-green-100 text-green-600 rounded-lg"><Users className="w-6 h-6" /></div>
                     <h3 className="font-bold text-gray-800">Leasing Status</h3>
                   </div>
                   <p className="text-gray-500 text-sm mb-4">
                     {property.units - Math.floor(property.units * (property.occupancyRate/100))} units vacant. {pApplicants.length} applicants in pipeline.
                   </p>
                   <span className="text-indigo-600 text-sm font-medium">Manage Leasing &rarr;</span>
                </div>
             </div>
           </div>
        )}

        {activeTab === 'maintenance' && (
          <div className="h-[600px]">
            <MaintenanceBoard tickets={pTickets} onUpdateStatus={onUpdateTicketStatus} onTicketClick={onTicketClick} />
          </div>
        )}

        {activeTab === 'financials' && (
          <Financials 
            payments={pPayments} 
            expenses={pExpenses} 
            properties={[property]} // Pass only this property so dropdown logic works (showing 1 option)
          />
        )}

        {activeTab === 'assets' && (
          <div className="h-[600px]">
            <AssetManager assets={pAssets} tickets={pTickets} />
          </div>
        )}

        {activeTab === 'documents' && (
          <DocumentVault documents={pDocuments} properties={[property]} />
        )}

        {activeTab === 'leasing' && (
          <LeasingCenter properties={[property]} applicants={pApplicants} />
        )}

      </div>

    </div>
  );
};