import React, { useState, useMemo } from 'react';
import { Property, Payment, Expense, Budget } from '../types';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle, 
  Search,
  Filter
} from 'lucide-react';

interface BudgetPlannerProps {
  properties: Property[];
  payments: Payment[];
  expenses: Expense[];
  budgets: Budget[];
  onUpdateBudget: (budget: Budget) => void;
}

export const BudgetPlanner: React.FC<BudgetPlannerProps> = ({ 
  properties, 
  payments, 
  expenses, 
  budgets,
  onUpdateBudget 
}) => {
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>(properties[0]?.id || '');
  const [selectedYear, setSelectedYear] = useState(2023);

  // Group Actuals
  const actuals = useMemo(() => {
    const data: Record<string, { income: number, expense: number }> = {};
    
    // Sum Income
    payments.forEach(p => {
      if (p.propertyId === selectedPropertyId && p.status === 'Paid') {
        const cat = 'Rent'; // Simplify: all payments are rent for now, or use p.type
        if (!data[cat]) data[cat] = { income: 0, expense: 0 };
        data[cat].income += p.amount;
      }
    });

    // Sum Expenses
    expenses.forEach(e => {
      if (e.propertyId === selectedPropertyId) {
        if (!data[e.category]) data[e.category] = { income: 0, expense: 0 };
        data[e.category].expense += e.amount;
      }
    });

    return data;
  }, [payments, expenses, selectedPropertyId]);

  const propertyBudgets = budgets.filter(b => b.propertyId === selectedPropertyId && b.year === selectedYear);

  return (
    <div className="h-full flex flex-col space-y-6 animate-fadeIn">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
         <div>
           <h2 className="text-xl font-bold text-gray-800">Budget Planner</h2>
           <p className="text-gray-500 text-sm">Forecast vs Actuals for {selectedYear}</p>
         </div>
         <div className="flex gap-3">
            <select 
              value={selectedPropertyId}
              onChange={(e) => setSelectedPropertyId(e.target.value)}
              className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              {properties.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
            <select 
              value={selectedYear}
              onChange={(e) => setSelectedYear(Number(e.target.value))}
              className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              <option value={2023}>2023</option>
              <option value={2024}>2024</option>
            </select>
         </div>
      </div>

      {/* Main Grid */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex-1 flex flex-col">
         
         <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
               <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-xs text-gray-500 uppercase tracking-wider">
                     <th className="px-6 py-4 font-semibold">Category</th>
                     <th className="px-6 py-4 font-semibold">Type</th>
                     <th className="px-6 py-4 font-semibold text-right">Monthly Budget</th>
                     <th className="px-6 py-4 font-semibold text-right">Annual Budget</th>
                     <th className="px-6 py-4 font-semibold text-right">Actual (YTD)</th>
                     <th className="px-6 py-4 font-semibold text-right">Variance</th>
                     <th className="px-6 py-4 font-semibold text-center">Status</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100">
                  {/* Map existing budget lines */}
                  {propertyBudgets.map(budget => {
                     const actualAmount = budget.type === 'Income' 
                        ? (actuals[budget.category]?.income || 0)
                        : (actuals[budget.category]?.expense || 0);
                     
                     // Mock YTD Budget (assuming full year for demo simplicity, or prorate by current month)
                     const annualBudget = budget.monthlyAmount * 12;
                     
                     // Variance: For Income, Positive is good. For Expense, Negative is good.
                     const variance = budget.type === 'Income' 
                        ? actualAmount - annualBudget 
                        : annualBudget - actualAmount;

                     const isGood = variance >= 0;
                     const percentUsed = Math.min(100, (actualAmount / annualBudget) * 100);

                     return (
                        <tr key={budget.id} className="hover:bg-gray-50 transition">
                           <td className="px-6 py-4 font-medium text-gray-900">{budget.category}</td>
                           <td className="px-6 py-4">
                              <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                                 budget.type === 'Income' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                              }`}>
                                 {budget.type}
                              </span>
                           </td>
                           <td className="px-6 py-4 text-right text-gray-600">${budget.monthlyAmount.toLocaleString()}</td>
                           <td className="px-6 py-4 text-right font-bold text-gray-800">${annualBudget.toLocaleString()}</td>
                           <td className="px-6 py-4 text-right text-gray-600">${actualAmount.toLocaleString()}</td>
                           <td className={`px-6 py-4 text-right font-bold ${isGood ? 'text-green-600' : 'text-red-600'}`}>
                              {variance > 0 ? '+' : ''}{variance.toLocaleString()}
                           </td>
                           <td className="px-6 py-4">
                              <div className="w-24 mx-auto bg-gray-200 rounded-full h-1.5 overflow-hidden">
                                 <div 
                                    className={`h-full rounded-full ${isGood ? 'bg-green-500' : 'bg-red-500'}`} 
                                    style={{ width: `${percentUsed}%` }}
                                 ></div>
                              </div>
                              <p className="text-[10px] text-center text-gray-400 mt-1">{percentUsed.toFixed(0)}% Used</p>
                           </td>
                        </tr>
                     );
                  })}
                  
                  {/* Add Row Placeholder */}
                  <tr>
                     <td colSpan={7} className="px-6 py-3 text-center">
                        <button className="text-sm text-indigo-600 font-medium hover:underline flex items-center justify-center gap-1 w-full">
                           <DollarSign className="w-4 h-4" /> Add Budget Line Item
                        </button>
                     </td>
                  </tr>
               </tbody>
            </table>
         </div>
      </div>

    </div>
  );
};