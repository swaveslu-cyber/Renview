import React from 'react';
import { 
  TrendingUp, 
  DollarSign, 
  PieChart as PieChartIcon, 
  ArrowUpRight, 
  Building2, 
  Download,
  Calendar,
  Wallet
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';
import { Property, Payment, Expense } from '../types';

interface OwnerDashboardProps {
  properties: Property[];
  payments: Payment[];
  expenses: Expense[];
}

export const OwnerDashboard: React.FC<OwnerDashboardProps> = ({ properties, payments, expenses }) => {
  
  // 1. Calculate Financial Metrics
  const totalRevenue = payments.filter(p => p.status === 'Paid').reduce((sum, p) => sum + p.amount, 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const noi = totalRevenue - totalExpenses;
  
  // Mock Cap Rate (Market Standard)
  const capRate = 0.055; // 5.5%
  const portfolioValue = (noi * 12) / capRate; // Annualized NOI / Cap Rate
  
  // Mock Distributions
  const distributions = [
    { id: 'd1', date: '2023-11-01', amount: 15450, status: 'Sent' },
    { id: 'd2', date: '2023-10-01', amount: 14200, status: 'Sent' },
    { id: 'd3', date: '2023-09-01', amount: 14800, status: 'Sent' },
  ];

  // Chart Data
  const performanceData = [
    { month: 'Jun', income: 42000, expense: 12000, noi: 30000 },
    { month: 'Jul', income: 43500, expense: 15000, noi: 28500 },
    { month: 'Aug', income: 42800, expense: 11500, noi: 31300 },
    { month: 'Sep', income: 44200, expense: 13000, noi: 31200 },
    { month: 'Oct', income: 45000, expense: 12500, noi: 32500 },
    { month: 'Nov', income: 46100, expense: 14000, noi: 32100 },
  ];

  return (
    <div className="space-y-6 animate-fadeIn max-w-7xl mx-auto">
      
      {/* Welcome & Context */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Portfolio Overview</h1>
          <p className="text-gray-500">Financial performance and asset valuation.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition shadow-sm">
            <Calendar className="w-4 h-4" /> YTD
          </button>
          <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-bold shadow-lg shadow-indigo-200 transition">
            <Download className="w-4 h-4" /> Investor Report
          </button>
        </div>
      </div>

      {/* KPI Cards (Fintech Style) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Portfolio Value */}
        <div className="bg-gray-900 text-white p-6 rounded-2xl shadow-xl relative overflow-hidden group">
           <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -translate-y-10 translate-x-10 group-hover:scale-110 transition duration-700"></div>
           <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">Est. Portfolio Value</p>
           <h3 className="text-3xl font-bold mb-2">${(portfolioValue / 1000000).toFixed(2)}M</h3>
           <div className="flex items-center gap-2 text-xs text-green-400 font-medium">
             <span className="bg-white/10 px-1.5 py-0.5 rounded flex items-center gap-1">
               <ArrowUpRight className="w-3 h-3" /> 4.2%
             </span>
             <span>vs last valuation</span>
           </div>
        </div>

        {/* Net Operating Income */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
           <div className="flex justify-between items-start mb-4">
             <div className="p-2 bg-green-50 text-green-600 rounded-lg">
               <TrendingUp className="w-6 h-6" />
             </div>
             <span className="text-xs font-bold bg-green-100 text-green-700 px-2 py-1 rounded-full">+12% YTD</span>
           </div>
           <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">Net Operating Income (NOI)</p>
           <h3 className="text-2xl font-bold text-gray-800">${noi.toLocaleString()}</h3>
        </div>

        {/* Cash Flow */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
           <div className="flex justify-between items-start mb-4">
             <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
               <Wallet className="w-6 h-6" />
             </div>
             <span className="text-xs font-bold bg-gray-100 text-gray-600 px-2 py-1 rounded-full">Monthly</span>
           </div>
           <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">Cash Flow</p>
           <h3 className="text-2xl font-bold text-gray-800">${(noi * 0.8).toLocaleString()}</h3> {/* Post-debt service mock */}
        </div>

        {/* Cap Rate */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
           <div className="flex justify-between items-start mb-4">
             <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
               <PieChartIcon className="w-6 h-6" />
             </div>
           </div>
           <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">Avg. Cap Rate</p>
           <h3 className="text-2xl font-bold text-gray-800">{(capRate * 100).toFixed(1)}%</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
           <div className="flex justify-between items-center mb-6">
             <h3 className="text-lg font-bold text-gray-800">Financial Performance</h3>
             <div className="flex gap-2">
                <span className="flex items-center gap-1 text-xs text-gray-500">
                  <div className="w-2 h-2 rounded-full bg-indigo-500"></div> Income
                </span>
                <span className="flex items-center gap-1 text-xs text-gray-500">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div> NOI
                </span>
             </div>
           </div>
           <div className="h-[300px]">
             <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={performanceData}>
                 <defs>
                   <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                     <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                   </linearGradient>
                   <linearGradient id="colorNoi" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#22c55e" stopOpacity={0.1}/>
                     <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                   </linearGradient>
                 </defs>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                 <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                 <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} prefix="$" />
                 <Tooltip 
                   contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                   formatter={(value: number) => [`$${value.toLocaleString()}`, '']}
                 />
                 <Area type="monotone" dataKey="income" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorIncome)" />
                 <Area type="monotone" dataKey="noi" stroke="#22c55e" strokeWidth={3} fillOpacity={1} fill="url(#colorNoi)" />
               </AreaChart>
             </ResponsiveContainer>
           </div>
        </div>

        {/* Distributions List */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
           <h3 className="text-lg font-bold text-gray-800 mb-4">Recent Distributions</h3>
           <div className="space-y-4">
              {distributions.map(dist => (
                <div key={dist.id} className="flex items-center justify-between p-3 border border-gray-100 rounded-xl hover:bg-gray-50 transition">
                   <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600">
                        <DollarSign className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">Owner Draw</p>
                        <p className="text-xs text-gray-500">{new Date(dist.date).toLocaleDateString()}</p>
                      </div>
                   </div>
                   <div className="text-right">
                     <p className="text-sm font-bold text-gray-900">+${dist.amount.toLocaleString()}</p>
                     <span className="text-[10px] uppercase font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded">
                       {dist.status}
                     </span>
                   </div>
                </div>
              ))}
              <div className="pt-4 border-t border-gray-50">
                <button className="w-full py-2 text-sm font-bold text-indigo-600 hover:bg-indigo-50 rounded-lg transition">
                  View All Transactions
                </button>
              </div>
           </div>
        </div>
      </div>

      {/* Property Performance Grid */}
      <h2 className="text-xl font-bold text-gray-800 mt-8">Asset Performance</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map(property => {
          const propRevenue = 45000; // Mocked
          const propExpense = 12000; // Mocked
          const propNOI = propRevenue - propExpense;

          return (
            <div key={property.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition group">
               <div className="relative h-40">
                 <img src={property.image} alt={property.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                 <div className="absolute bottom-4 left-4 text-white">
                   <h3 className="font-bold text-lg">{property.name}</h3>
                   <p className="text-xs opacity-90 flex items-center gap-1">
                     <Building2 className="w-3 h-3" /> {property.address}
                   </p>
                 </div>
               </div>
               <div className="p-5">
                  <div className="grid grid-cols-2 gap-4 mb-4">
                     <div>
                       <p className="text-xs text-gray-500 uppercase font-bold">Occupancy</p>
                       <p className="text-lg font-bold text-gray-800">{property.occupancyRate}%</p>
                     </div>
                     <div>
                       <p className="text-xs text-gray-500 uppercase font-bold">NOI (YTD)</p>
                       <p className="text-lg font-bold text-green-600">${propNOI.toLocaleString()}</p>
                     </div>
                  </div>
                  <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden mb-4">
                     <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${property.occupancyRate}%` }}></div>
                  </div>
                  <button className="w-full py-2 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition">
                    View Financials
                  </button>
               </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};