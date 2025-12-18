
import React, { useState, useMemo } from 'react';
import { Property, Payment, Expense, Ticket, ReportDefinition } from '../types';
import { 
  FileText, 
  Download, 
  Filter, 
  Table,
  Loader2
} from 'lucide-react';

interface ReportsAnalyticsProps {
  properties: Property[];
  payments: Payment[];
  expenses: Expense[];
  tickets: Ticket[];
}

const REPORT_TYPES: ReportDefinition[] = [
  { 
    id: 'rent-roll', 
    name: 'Rent Roll', 
    description: 'Detailed list of all units, tenants, and payment status.', 
    category: 'Financial',
    columns: ['Unit', 'Tenant', 'Status', 'Rent Amount', 'Paid Date']
  },
  { 
    id: 'pl-statement', 
    name: 'Profit & Loss', 
    description: 'Income vs Expenses breakdown per property.', 
    category: 'Financial',
    columns: ['Category', 'Description', 'Type', 'Amount', 'Date']
  },
  { 
    id: 'maintenance-log', 
    name: 'Maintenance Log', 
    description: 'History of all work orders and associated costs.', 
    category: 'Operational',
    columns: ['Ticket ID', 'Title', 'Category', 'Priority', 'Status', 'Cost']
  },
  { 
    id: 'occupancy-report', 
    name: 'Occupancy & Vacancy', 
    description: 'Historical occupancy rates and turnover time.', 
    category: 'Leasing',
    columns: ['Property', 'Total Units', 'Occupied', 'Vacant', 'Occupancy %']
  }
];

export const ReportsAnalytics: React.FC<ReportsAnalyticsProps> = ({ properties, payments, expenses, tickets }) => {
  const [selectedReportId, setSelectedReportId] = useState<string>('rent-roll');
  const [filterPropertyId, setFilterPropertyId] = useState<string>('all');
  const [isExporting, setIsExporting] = useState(false);

  const selectedReport = REPORT_TYPES.find(r => r.id === selectedReportId);

  // Generate Data based on Report Type
  const reportData = useMemo(() => {
    let data: any[] = [];

    // Filter Helpers
    const filterProp = (pid: string) => filterPropertyId === 'all' || pid === filterPropertyId;

    if (selectedReportId === 'rent-roll') {
      data = payments
        .filter(p => filterProp(p.propertyId))
        .map(p => ({
          Unit: p.unitId,
          Tenant: p.tenantName,
          Status: p.status,
          Amount: p.amount,
          Date: new Date(p.date).toLocaleDateString()
        }));
    } else if (selectedReportId === 'pl-statement') {
      // Combine payments (income) and expenses
      const incomes = payments.filter(p => filterProp(p.propertyId)).map(p => ({
        Category: 'Rental Income',
        Description: `Rent - Unit ${p.unitId}`,
        Type: 'Income',
        Amount: p.amount,
        Date: new Date(p.date).toLocaleDateString()
      }));
      const costs = expenses.filter(e => filterProp(e.propertyId)).map(e => ({
        Category: e.category,
        Description: e.description,
        Type: 'Expense',
        Amount: -e.amount,
        Date: new Date(e.date).toLocaleDateString()
      }));
      data = [...incomes, ...costs];
    } else if (selectedReportId === 'maintenance-log') {
      data = tickets
        .filter(t => filterProp(t.propertyId))
        .map(t => {
          const cost = expenses.find(e => e.ticketId === t.id)?.amount || 0;
          return {
            ID: `#${t.id}`,
            Title: t.title,
            Category: t.category,
            Priority: t.priority,
            Status: t.status,
            Cost: cost
          };
        });
    } else if (selectedReportId === 'occupancy-report') {
      data = properties
        .filter(p => filterProp(p.id))
        .map(p => ({
          Property: p.name,
          Units: p.units,
          Occupied: Math.round(p.units * (p.occupancyRate / 100)),
          Vacant: p.units - Math.round(p.units * (p.occupancyRate / 100)),
          Rate: `${p.occupancyRate}%`
        }));
    }

    return data;
  }, [selectedReportId, filterPropertyId, payments, expenses, tickets, properties]);

  const downloadCSV = () => {
    setIsExporting(true);
    
    // Simulate minor delay for UX
    setTimeout(() => {
      if (reportData.length === 0) {
        setIsExporting(false);
        alert("No data to export.");
        return;
      }

      // 1. Get Headers
      const headers = Object.keys(reportData[0]);
      
      // 2. Build CSV String
      const csvRows = [
        headers.join(','), // Header row
        ...reportData.map(row => headers.map(fieldName => {
          // Escape quotes and wrap values in quotes
          const val = row[fieldName]?.toString() || '';
          return `"${val.replace(/"/g, '""')}"`;
        }).join(','))
      ];
      const csvString = csvRows.join('\n');

      // 3. Trigger Download
      const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', `${selectedReportId}_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      setIsExporting(false);
    }, 800);
  };

  return (
    <div className="h-full flex flex-col md:flex-row gap-6 animate-fadeIn max-w-7xl mx-auto">
      
      {/* Sidebar: Report Library */}
      <div className="w-full md:w-72 flex flex-col gap-6 shrink-0">
        <div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Reports</h2>
          <p className="text-sm text-gray-500">Generate insights and exports.</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
           <div className="p-4 bg-gray-50 border-b border-gray-100 font-bold text-xs text-gray-500 uppercase tracking-wider">
             Standard Reports
           </div>
           <div className="divide-y divide-gray-50">
             {REPORT_TYPES.map(report => (
               <button
                 key={report.id}
                 onClick={() => setSelectedReportId(report.id)}
                 className={`w-full text-left p-4 hover:bg-gray-50 transition flex items-start gap-3 ${
                   selectedReportId === report.id ? 'bg-indigo-50 border-l-4 border-l-indigo-600' : 'border-l-4 border-l-transparent'
                 }`}
               >
                 <div className={`mt-0.5 p-1.5 rounded-lg ${
                    selectedReportId === report.id ? 'bg-indigo-100 text-indigo-600' : 'bg-gray-100 text-gray-500'
                 }`}>
                    <FileText className="w-4 h-4" />
                 </div>
                 <div>
                   <h4 className={`text-sm font-bold ${selectedReportId === report.id ? 'text-indigo-900' : 'text-gray-700'}`}>
                     {report.name}
                   </h4>
                   <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">
                     {report.category}
                   </p>
                 </div>
               </button>
             ))}
           </div>
        </div>

        <div className="bg-indigo-900 text-white p-6 rounded-xl shadow-lg relative overflow-hidden">
           <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -translate-y-16 translate-x-16"></div>
           <h3 className="font-bold text-lg mb-2">Custom Reports?</h3>
           <p className="text-indigo-200 text-sm mb-4">
             Need a specialized view? Our team can build custom SQL reports for your portfolio.
           </p>
           <button className="w-full bg-white text-indigo-900 py-2 rounded-lg text-sm font-bold hover:bg-indigo-50 transition">
             Contact Support
           </button>
        </div>
      </div>

      {/* Main Content: Report Preview */}
      <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col overflow-hidden h-[600px] md:h-auto">
        
        {/* Toolbar */}
        <div className="p-5 border-b border-gray-100 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
           <div>
             <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
               {selectedReport?.name}
               <span className="text-xs font-normal text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                 {reportData.length} Records
               </span>
             </h3>
             <p className="text-sm text-gray-500">{selectedReport?.description}</p>
           </div>

           <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2">
                 <Filter className="w-4 h-4 text-gray-400" />
                 <select 
                   value={filterPropertyId}
                   onChange={(e) => setFilterPropertyId(e.target.value)}
                   className="bg-transparent text-sm font-medium text-gray-700 outline-none cursor-pointer"
                 >
                   <option value="all">All Properties</option>
                   {properties.map(p => (
                     <option key={p.id} value={p.id}>{p.name}</option>
                   ))}
                 </select>
              </div>

              <div className="flex gap-2">
                 <button 
                   onClick={downloadCSV}
                   disabled={isExporting}
                   className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-indigo-600 transition disabled:opacity-50"
                 >
                   {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Table className="w-4 h-4" />}
                   CSV
                 </button>
                 <button 
                   onClick={downloadCSV} // Reusing CSV for demo, PDF usually requires server-side or heavy library
                   disabled={isExporting}
                   className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold hover:bg-indigo-700 shadow-sm transition disabled:opacity-70"
                 >
                   <Download className="w-4 h-4" /> Export PDF
                 </button>
              </div>
           </div>
        </div>

        {/* Data Table */}
        <div className="flex-1 overflow-x-auto">
           <table className="w-full text-left border-collapse">
              <thead>
                 <tr className="bg-gray-50 border-b border-gray-100">
                    {reportData.length > 0 ? Object.keys(reportData[0]).map((key) => (
                      <th key={key} className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                        {key}
                      </th>
                    )) : (
                      selectedReport?.columns.map(c => <th key={c} className="px-6 py-4 text-xs font-bold text-gray-500">{c}</th>)
                    )}
                 </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                 {reportData.length > 0 ? (
                   reportData.map((row, i) => (
                     <tr key={i} className="hover:bg-gray-50 transition">
                        {Object.values(row).map((val: any, idx) => (
                          <td key={idx} className="px-6 py-3 text-sm text-gray-700 whitespace-nowrap">
                            {val}
                          </td>
                        ))}
                     </tr>
                   ))
                 ) : (
                   <tr>
                     <td colSpan={6} className="px-6 py-12 text-center text-gray-400">
                        No data available for current filters.
                     </td>
                   </tr>
                 )}
              </tbody>
           </table>
        </div>

        {/* Footer Summary */}
        <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-between items-center text-xs text-gray-500">
           <span>Generated on {new Date().toLocaleDateString()}</span>
           <span>PropStream Reporting Engine v2.1</span>
        </div>

      </div>

    </div>
  );
};
