
import React, { useMemo, useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell, Legend, Sector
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
  X,
  Calendar,
  Sparkles,
  TrendingUp,
  ShieldAlert,
  Lightbulb,
  Plus
} from 'lucide-react';
import { StatCardProps, Property, Ticket, Payment, Expense, DashboardConfig } from '../types';
import { generatePortfolioInsights, AIPortfolioInsight } from '../services/aiService';

interface DashboardProps {
  properties: Property[];
  tickets: Ticket[];
  payments: Payment[];
  expenses: Expense[];
  config: DashboardConfig;
  setConfig: React.Dispatch<React.SetStateAction<DashboardConfig>>;
  onAddProperty?: () => void;
}

const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444'];

const StatCard: React.FC<StatCardProps> = ({ title, value, change, trend, icon }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition group">
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
        {icon}
      </div>
      {change && (
        <span className={`text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 ${
          trend === 'up' ? 'bg-green-100 text-green-700' : 
          trend === 'down' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'
        }`}>
          {trend === 'up' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
          {change}
        </span>
      )}
    </div>
    <h3 className="text-gray-500 text-sm font-medium mb-1">{title}</h3>
    <p className="text-3xl font-bold text-gray-800 tracking-tight">{value}</p>
  </div>
);

// Active Shape for Donut Chart
const renderActiveShape = (props: any) => {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill, payload, percent, value } = props;

  return (
    <g>
      <text x={cx} y={cy - 10} dy={8} textAnchor="middle" fill="#1f2937" className="text-sm font-bold">
        {payload.name}
      </text>
      <text x={cx} y={cy + 10} dy={8} textAnchor="middle" fill="#6b7280" className="text-xs">
        {value} Tickets
      </text>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 6}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
      <Sector
        cx={cx}
        cy={cy}
        startAngle={startAngle}
        endAngle={endAngle}
        innerRadius={outerRadius + 8}
        outerRadius={outerRadius + 12}
        fill={fill}
        opacity={0.3}
      />
    </g>
  );
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-xl border border-gray-100 text-sm">
        <p className="font-bold text-gray-800 mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }}></div>
            <span className="text-gray-500 capitalize">{entry.name}:</span>
            <span className="font-mono font-bold text-gray-800">
              {entry.name === 'Revenue' || entry.name === 'Expenses' ? '$' : ''}
              {entry.value.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export const Dashboard: React.FC<DashboardProps> = ({ properties, tickets, payments, expenses, config, setConfig, onAddProperty }) => {
  const [downloadingReport, setDownloadingReport] = useState<string | null>(null);
  const [isEditingLayout, setIsEditingLayout] = useState(false);
  const [pieIndex, setPieIndex] = useState(0);
  const [timeRange, setTimeRange] = useState<'1M' | '6M' | '1Y'>('6M');
  
  // AI Insights State
  const [insights, setInsights] = useState<AIPortfolioInsight | null>(null);
  const [loadingInsights, setLoadingInsights] = useState(false);
  
  // 1. Calculate Core Stats
  const totalUnits = properties.reduce((acc, p) => acc + p.units, 0);
  const avgOccupancy = properties.length > 0 ? Math.round(properties.reduce((acc, p) => acc + p.occupancyRate, 0) / properties.length) : 0;
  const totalRevenue = payments.filter(p => p.status === 'Paid').reduce((acc, p) => acc + p.amount, 0);
  const openHighPriorityTickets = tickets.filter(t => t.status !== 'Completed' && (t.priority === 'High' || t.priority === 'Emergency')).length;

  // 2. Generate Chart Data with interactivity
  const chartData = useMemo(() => {
    // Determine base values
    const baseRevenue = totalRevenue > 0 ? totalRevenue : (properties.length > 0 ? 45000 : 0);
    const multiplier = timeRange === '1M' ? 0.25 : timeRange === '1Y' ? 1.5 : 1;
    
    // Points Config
    let points = 6;
    let startMonthIndex = 5; // Default for 6M (ending in current month)
    const currentMonth = new Date().getMonth();
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    if (timeRange === '1M') {
      points = 4; // Weeks
    } else if (timeRange === '1Y') {
      points = 12;
    }

    return Array.from({ length: points }).map((_, i) => {
        let label = '';
        let rev = 0;
        let exp = 0;

        if (timeRange === '1M') {
           label = `Week ${i + 1}`;
           rev = Math.round((baseRevenue / 4) * (0.9 + Math.random() * 0.2));
           exp = Math.round(rev * 0.35);
        } else {
           // Calculate month index looking backward from current month
           // e.g., if 6M and i=0 (first point), we want (current - 5)
           // if 1Y and i=0, we want (current - 11)
           const offset = points - 1 - i; 
           let monthIdx = currentMonth - offset;
           if (monthIdx < 0) monthIdx += 12;
           label = monthNames[monthIdx];
           
           // Add some "trend" logic
           const trendFactor = 1 + (i / points) * 0.1; // Growing 10% over the period
           rev = Math.round(baseRevenue * trendFactor * (0.95 + Math.random() * 0.1));
           exp = Math.round(rev * 0.4 * (0.9 + Math.random() * 0.2));
        }

        return {
            name: label,
            revenue: rev,
            expenses: exp
        };
    });
  }, [totalRevenue, timeRange, properties.length]);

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

  const onPieEnter = (_: any, index: number) => {
    setPieIndex(index);
  };

  const handleGenerateInsights = async () => {
    setLoadingInsights(true);
    const metrics = {
      totalUnits,
      occupancyRate: avgOccupancy,
      totalRevenue,
      openTickets: tickets.filter(t => t.status !== 'Completed').length,
      urgentTickets: openHighPriorityTickets,
      expenseRatio: 0.35 // Mock
    };
    const result = await generatePortfolioInsights(metrics);
    setInsights(result);
    setLoadingInsights(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn" id="tour-complete">
      <div className="flex justify-between items-center">
         <div>
            <h2 className="text-2xl font-bold text-gray-800">Dashboard</h2>
            <p className="text-gray-500">Welcome back, here's what's happening today.</p>
         </div>
         <button 
          onClick={() => setIsEditingLayout(!isEditingLayout)}
          className="flex items-center gap-2 text-xs font-bold text-gray-500 bg-white border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 hover:text-indigo-600 transition"
        >
          <Settings className="w-3 h-3" />
          {isEditingLayout ? 'Done' : 'Edit Layout'}
        </button>
      </div>

      {/* Empty State Welcome Banner */}
      {properties.length === 0 && (
        <div className="bg-indigo-600 rounded-xl p-8 text-white shadow-xl relative overflow-hidden animate-slideDown">
           <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -translate-y-32 translate-x-16 blur-2xl"></div>
           <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                 <h2 className="text-2xl font-bold mb-2">Welcome to your new Workspace!</h2>
                 <p className="text-indigo-100 max-w-xl">
                    Your database is successfully connected but currently empty. 
                    Start by adding your first property to unlock the full power of PropStream's AI features.
                 </p>
              </div>
              <button 
                onClick={onAddProperty}
                className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-bold shadow-lg hover:bg-gray-50 transition transform hover:scale-105 flex items-center gap-2"
              >
                <Plus className="w-5 h-5" /> Add Your First Property
              </button>
           </div>
        </div>
      )}

      {/* AI Portfolio Intelligence Card */}
      <div className="bg-gradient-to-r from-gray-900 to-indigo-900 rounded-xl p-1 shadow-lg overflow-hidden">
         <div className="bg-white/5 backdrop-blur-sm p-6 rounded-lg h-full text-white">
            <div className="flex justify-between items-start mb-6">
               <div className="flex items-center gap-3">
                  <div className="p-2 bg-indigo-500/20 rounded-lg backdrop-blur-md border border-indigo-500/30">
                     <Sparkles className="w-6 h-6 text-indigo-300" />
                  </div>
                  <div>
                     <h3 className="font-bold text-lg">Portfolio Intelligence</h3>
                     <p className="text-indigo-200 text-sm">AI-powered analysis of your property data.</p>
                  </div>
               </div>
               {!insights && (
                 <button 
                   onClick={handleGenerateInsights}
                   disabled={loadingInsights}
                   className="bg-white text-indigo-900 px-4 py-2 rounded-lg text-sm font-bold shadow-lg hover:bg-indigo-50 transition flex items-center gap-2 disabled:opacity-70"
                 >
                   {loadingInsights ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                   Generate Insights
                 </button>
               )}
            </div>

            {loadingInsights && (
               <div className="flex flex-col items-center justify-center py-8">
                  <Loader2 className="w-8 h-8 text-indigo-300 animate-spin mb-3" />
                  <p className="text-indigo-200 text-sm animate-pulse">Analyzing financials, occupancy, and maintenance trends...</p>
               </div>
            )}

            {insights && (
               <div className="grid grid-cols-1 md:grid-cols-4 gap-6 animate-fadeIn">
                  <div className="md:col-span-1 bg-white/10 rounded-xl p-4 flex flex-col items-center justify-center border border-white/10 relative overflow-hidden">
                     <div className="relative z-10 text-center">
                        <span className="text-4xl font-bold text-white">{insights.healthScore}</span>
                        <span className="text-sm block text-indigo-200 uppercase tracking-wider font-bold mt-1">Health Score</span>
                     </div>
                     <div 
                        className={`absolute bottom-0 left-0 h-1 transition-all duration-1000 ${
                           insights.healthScore > 80 ? 'bg-green-400' : insights.healthScore > 60 ? 'bg-yellow-400' : 'bg-red-400'
                        }`} 
                        style={{ width: `${insights.healthScore}%` }}
                     ></div>
                  </div>
                  
                  <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-4">
                     <div className="space-y-2">
                        <span className="text-xs font-bold text-indigo-300 uppercase flex items-center gap-2">
                           <TrendingUp className="w-3 h-3" /> Summary
                        </span>
                        <p className="text-sm text-indigo-50 leading-relaxed">{insights.summary}</p>
                     </div>
                     <div className="space-y-2">
                        <span className="text-xs font-bold text-red-300 uppercase flex items-center gap-2">
                           <ShieldAlert className="w-3 h-3" /> Key Risk
                        </span>
                        <p className="text-sm text-indigo-50 leading-relaxed">{insights.risk}</p>
                     </div>
                     <div className="space-y-2">
                        <span className="text-xs font-bold text-green-300 uppercase flex items-center gap-2">
                           <Lightbulb className="w-3 h-3" /> Opportunity
                        </span>
                        <p className="text-sm text-indigo-50 leading-relaxed">{insights.opportunity}</p>
                     </div>
                  </div>
               </div>
            )}
         </div>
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
          <div id="financial-chart" className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h3 className="text-lg font-bold text-gray-800">Financial Performance</h3>
                <p className="text-sm text-gray-500">Revenue vs. Expenses Overview</p>
              </div>
              <div className="flex gap-2">
                 <div className="flex bg-gray-100 p-1 rounded-lg">
                    {['1M', '6M', '1Y'].map(range => (
                        <button 
                            key={range}
                            onClick={() => setTimeRange(range as any)}
                            className={`px-3 py-1 text-xs font-bold rounded-md transition ${timeRange === range ? 'bg-white shadow text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            {range}
                        </button>
                    ))}
                 </div>
                 <button className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-indigo-600 border border-gray-200 rounded-lg px-3 py-1.5 hover:bg-gray-50 transition">
                    <Download className="w-4 h-4" />
                 </button>
              </div>
            </div>
            <div className="flex-1 min-h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fill: '#9ca3af', fontSize: 12}} 
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{fill: '#9ca3af', fontSize: 12}} 
                    prefix="$" 
                    dx={-10}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend iconType="circle" wrapperStyle={{paddingTop: '20px'}} />
                  <Area 
                    type="monotone" 
                    dataKey="revenue" 
                    name="Revenue" 
                    stroke="#4f46e5" 
                    strokeWidth={3} 
                    fillOpacity={1} 
                    fill="url(#colorRevenue)" 
                    animationDuration={800}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="expenses" 
                    name="Expenses" 
                    stroke="#ef4444" 
                    strokeWidth={3} 
                    fillOpacity={1} 
                    fill="url(#colorExpense)" 
                    animationDuration={800}
                  />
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
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex-1 flex flex-col justify-center">
              <h3 className="text-sm font-bold text-gray-800 mb-2 uppercase tracking-wider">Issue Distribution</h3>
              <div className="h-[220px] w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      activeIndex={pieIndex}
                      activeShape={renderActiveShape}
                      data={ticketStats}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      dataKey="value"
                      onMouseEnter={onPieEnter}
                    >
                      {ticketStats.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                      ))}
                    </Pie>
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
            {properties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {properties.map(p => (
                  <div key={p.id} className="flex items-center gap-4 p-4 border border-gray-100 rounded-xl hover:border-indigo-100 hover:shadow-md transition group">
                    <img src={p.image} alt={p.name} className="w-16 h-16 rounded-lg object-cover group-hover:scale-105 transition-transform" />
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-800">{p.name}</h4>
                      <div className="flex items-center gap-3 text-sm mt-1">
                        <span className="text-gray-500">{p.units} Units</span>
                        <span className={`font-medium px-1.5 py-0.5 rounded ${p.occupancyRate >= 95 ? 'text-green-700 bg-green-50' : 'text-orange-700 bg-orange-50'}`}>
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
            ) : (
              <div className="text-center py-8 text-gray-400">
                No properties yet. Use the "Add Your First Property" button above to get started.
              </div>
            )}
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
                 <label className="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer">
                    <span className="font-medium text-sm">Financial Performance Chart</span>
                    <input 
                      type="checkbox" 
                      className="rounded text-indigo-600 focus:ring-indigo-500"
                      checked={config.showFinancials}
                      onChange={(e) => setConfig(prev => ({...prev, showFinancials: e.target.checked}))}
                    />
                 </label>
                 <label className="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer">
                    <span className="font-medium text-sm">Portfolio Performance</span>
                    <input 
                      type="checkbox" 
                      className="rounded text-indigo-600 focus:ring-indigo-500"
                      checked={config.showPortfolio}
                      onChange={(e) => setConfig(prev => ({...prev, showPortfolio: e.target.checked}))}
                    />
                 </label>
                 <label className="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer">
                    <span className="font-medium text-sm">Reports Center</span>
                    <input 
                      type="checkbox" 
                      className="rounded text-indigo-600 focus:ring-indigo-500"
                      checked={config.showReports}
                      onChange={(e) => setConfig(prev => ({...prev, showReports: e.target.checked}))}
                    />
                 </label>
                 <label className="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer">
                    <span className="font-medium text-sm">Issue Distribution</span>
                    <input 
                      type="checkbox" 
                      className="rounded text-indigo-600 focus:ring-indigo-500"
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
