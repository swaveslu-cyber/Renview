import React, { useMemo, useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell, Legend
} from 'recharts';
import { 
  Building2, 
  Users, 
  Wallet, 
  AlertCircle, 
  ArrowUp, 
  ArrowDown, 
  Download, 
  FileText, 
  Loader2, 
  Check,
  Settings,
  X
} from 'lucide-react';
import { StatCardProps, Property, Ticket, Payment, Expense, DashboardConfig } from '../types';

interface DashboardProps {
  properties: Property[];
  tickets: Ticket[];
  payments: Payment[];
  expenses: Expense[];
  config: DashboardConfig;
  setConfig: React.Dispatch<React.SetStateAction<DashboardConfig>>;
}

const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444'];

const StatCard: React.FC<StatCardProps> = ({ title, value, change, trend, icon }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
    <div className="flex justify-between items-start mb-4">
      <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
        {icon}
      </div>
      {change && (
        <span className={`text-xs font-medium px-2 py-1 rounded-full flex items-center gap-1 ${
          trend === 'up' ? 'bg-green-100 text-green-700' : 
          trend === 'down' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'
        }`}>
          {trend === 'up' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
          {change}
        </span>
      )}
    </div>
    <h3 className="text-gray-500 text-sm font-medium mb-1">{title}</h3>
    <p className="text-2xl font-bold text-gray-800">{value}</p>
  </div>
);

export const Dashboard: React.FC<DashboardProps> = ({ properties, tickets, payments, expenses, config, setConfig }) => {
  const [downloadingReport, setDownloadingReport] = useState<string | null>(null);
  const [isEditingLayout, setIsEditingLayout] = useState(false);
  
  // 1. Calculate Core Stats
  const totalUnits = properties.reduce((acc, p) => acc + p.units, 0);
  const avgOccupancy = Math.round(properties.reduce((acc, p) => acc + p.occupancyRate, 0) / properties.length);
  const totalRevenue = payments.filter(p => p.status === 'Paid').reduce((acc, p) => acc + p.amount, 0);
  const openHighPriorityTickets = tickets.filter(t => t.status !== 'Completed' && (t.priority === 'High' || t.priority === 'Emergency')).length;

  // 2. Generate Chart Data
  const chartData = useMemo(() => {
    // In a real app, we would group `payments` and `expenses` by month.
    // Here we generate a realistic trend based on the total.
    const baseRevenue = totalRevenue > 0 ? totalRevenue : 45000;
    return [
      { name: 'Jul', revenue: baseRevenue * 0.9, expenses: baseRevenue * 0.4 },
      { name: 'Aug', revenue: baseRevenue * 0.92, expenses: baseRevenue * 0.35 },
      { name: 'Sep', revenue: baseRevenue * 0.95, expenses: baseRevenue * 0.45 },
      { name: 'Oct', revenue: baseRevenue * 0.98, expenses: baseRevenue * 0.38 },
      { name: 'Nov', revenue: baseRevenue, expenses: expenses.reduce((a, b) => a + b.amount, 0) || baseRevenue * 0.4 },
      { name: 'Dec', revenue: baseRevenue * 1.05, expenses: baseRevenue * 0.42 }, // Forecast
    ];
  }, [totalRevenue, expenses]);

  // 3. Ticket Distribution Data
  const ticketStats = [
    { name: 'Plumbing', value: tickets.filter(t => t.category === 'Plumbing').length },
    { name: 'Electrical', value: tickets.filter(t => t.category === 'Electrical').length },
    { name: 'HVAC', value: tickets.filter(t => t.category === 'HVAC').length },
    { name: 'General', value: tickets.filter(t => t.category === 'General' || t.category === 'Structural' || t.category === 'Appliance').length },
  ];

  const handleDownloadReport = (reportName: string) => {
    setDownloadingReport(reportName);
    setTimeout(() => {
      setDownloadingReport(null);
    }, 2000);
  };

  return (
    <div className="space-y-6 animate-fadeIn" id="tour-complete">
      <div className="flex justify-end">
        <button 
          onClick={() => setIsEditingLayout(!isEditingLayout)}
          className="flex items-center gap-2 text-xs font-bold text-gray-500 bg-white border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 hover:text-indigo-600 transition"
        >
          <Settings className="w-3 h-3" />
          {isEditingLayout ? 'Done' : 'Edit Layout'}
        </button>
      </div>
      
      {/* KPI Cards */}
      <div id="kpi-cards" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Revenue (YTD)" 
          value={`$${(totalRevenue * 11).toLocaleString()}`} 
          change="12%" 
          trend="up" 
          icon={<Wallet className="w-5 h-5" />} 
        />
        <StatCard 
          title="Properties Managed" 
          value={properties.length.toString()} 
          icon={<Building2 className="w-5 h-5" />} 
        />
        <StatCard 
          title="Avg. Occupancy" 
          value={`${avgOccupancy}%`} 
          change="2%" 
          trend="down" 
          icon={<Users className="w-5 h-5" />} 
        />
        <StatCard 
          title="Urgent Issues" 
          value={openHighPriorityTickets.toString()} 
          change={openHighPriorityTickets > 0 ? "Needs Attention" : "All Clear"} 
          trend={openHighPriorityTickets > 0 ? "down" : "up"}
          icon={<AlertCircle className="w-5 h-5" />} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Financial Chart */}
        {config.showFinancials && (
          <div id="financial-chart" className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-lg font-bold text-gray-800">Financial Performance</h3>
                <p className="text-sm text-gray-500">Revenue vs. Expenses (Last 6 Months)</p>
              </div>
              <button className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-indigo-600 border border-gray-200 rounded-lg px-3 py-1.5 hover:bg-gray-50 transition">
                <Download className="w-4 h-4" /> Export
              </button>
            </div>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} prefix="$" />
                  <Tooltip 
                    contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                    formatter={(value: number) => [`$${value.toLocaleString()}`, '']}
                  />
                  <Legend iconType="circle" />
                  <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                  <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#ef4444" strokeWidth={3} fillOpacity={1} fill="url(#colorExpense)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Reports & Quick Actions */}
        <div className="space-y-6">
          
          {/* Quick Reports */}
          {config.showReports && (
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Reports Center</h3>
              <div className="space-y-3">
                {[
                  { name: 'Monthly Owner Statement', date: 'Nov 2023' },
                  { name: 'Rent Roll Summary', date: 'Nov 05, 2023' },
                  { name: 'Expense Ledger', date: 'Q3 2023' }
                ].map((report, i) => (
                  <div 
                    key={i} 
                    onClick={() => handleDownloadReport(report.name)}
                    className="flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:bg-gray-50 cursor-pointer group transition"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg group-hover:bg-indigo-600 group-hover:text-white transition">
                        {downloadingReport === report.name ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileText className="w-4 h-4" />}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-800">{report.name}</p>
                        <p className="text-xs text-gray-500">{report.date}</p>
                      </div>
                    </div>
                    {downloadingReport === report.name ? (
                       <span className="text-xs text-indigo-600 font-medium">Generating...</span>
                    ) : (
                       <Download className="w-4 h-4 text-gray-400 group-hover:text-indigo-600" />
                    )}
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 py-2 text-sm text-indigo-600 font-medium hover:bg-indigo-50 rounded-lg transition border border-dashed border-indigo-200">
                Generate Custom Report
              </button>
            </div>
          )}

          {/* Maintenance Distribution */}
          {config.showUrgentIssues && (
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex-1">
              <h3 className="text-sm font-bold text-gray-800 mb-4 uppercase tracking-wider">Issue Distribution</h3>
              <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={ticketStats}
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {ticketStats.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

        </div>
      </div>
      
      {/* Top Properties List */}
      {config.showPortfolio && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-gray-800">Portfolio Performance</h3>
              <button className="text-indigo-600 text-sm font-medium hover:underline">View All</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {properties.map(p => (
                <div key={p.id} className="flex items-center gap-4 p-4 border border-gray-100 rounded-xl hover:border-indigo-100 hover:shadow-md transition">
                  <img src={p.image} alt={p.name} className="w-16 h-16 rounded-lg object-cover" />
                  <div className="flex-1">
                    <h4 className="font-bold text-gray-800">{p.name}</h4>
                    <div className="flex items-center gap-3 text-sm mt-1">
                      <span className="text-gray-500">{p.units} Units</span>
                      <span className={`font-medium ${p.occupancyRate >= 95 ? 'text-green-600' : 'text-orange-500'}`}>
                        {p.occupancyRate}% Occ.
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-gray-900">${(p.units * 1450).toLocaleString()}</p>
                    <p className="text-xs text-gray-500">Est. Rev</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
      )}
      
      {isEditingLayout && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 flex items-center justify-center p-4">
           <div className="bg-white rounded-xl shadow-xl w-full max-w-sm animate-fadeIn">
              <div className="p-4 border-b flex justify-between items-center">
                 <h3 className="font-bold text-lg">Customize Dashboard</h3>
                 <button onClick={() => setIsEditingLayout(false)} className="p-1 hover:bg-gray-100 rounded-full"><X className="w-4 h-4" /></button>
              </div>
              <div className="p-6 space-y-4">
                 <label className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium text-sm">Financial Performance Chart</span>
                    <input 
                      type="checkbox" 
                      className="rounded text-indigo-600"
                      checked={config.showFinancials}
                      onChange={(e) => setConfig(prev => ({...prev, showFinancials: e.target.checked}))}
                    />
                 </label>
                 <label className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium text-sm">Portfolio Performance</span>
                    <input 
                      type="checkbox" 
                      className="rounded text-indigo-600"
                      checked={config.showPortfolio}
                      onChange={(e) => setConfig(prev => ({...prev, showPortfolio: e.target.checked}))}
                    />
                 </label>
                 <label className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium text-sm">Reports Center</span>
                    <input 
                      type="checkbox" 
                      className="rounded text-indigo-600"
                      checked={config.showReports}
                      onChange={(e) => setConfig(prev => ({...prev, showReports: e.target.checked}))}
                    />
                 </label>
                 <label className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium text-sm">Issue Distribution</span>
                    <input 
                      type="checkbox" 
                      className="rounded text-indigo-600"
                      checked={config.showUrgentIssues}
                      onChange={(e) => setConfig(prev => ({...prev, showUrgentIssues: e.target.checked}))}
                    />
                 </label>
              </div>
           </div>
        </div>
      )}

    </div>
  );
};