import React, { useState } from 'react';
import { Payment, Expense, Property, Budget } from '../types';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  Search, 
  Filter, 
  ArrowUpRight, 
  ArrowDownRight,
  Plus,
  FileText,
  PieChart
} from 'lucide-react';
import { BudgetPlanner } from './BudgetPlanner';
import { AddExpenseModal } from './AddExpenseModal';
import { MOCK_BUDGET } from '../constants';

interface FinancialsProps {
  payments: Payment[];
  expenses: Expense[];
  properties: Property[];
  onAddExpense?: (expense: Omit<Expense, 'id'>) => void;
}

export const Financials: React.FC<FinancialsProps> = ({ payments, expenses, properties, onAddExpense }) => {
  const [activeTab, setActiveTab] = useState<'income' | 'expenses' | 'budget'>('income');
  const [filterProperty, setFilterProperty] = useState('all');
  const [budgets, setBudgets] = useState<Budget[]>(MOCK_BUDGET);
  const [isAddExpenseModalOpen, setIsAddExpenseModalOpen] = useState(false);

  // Calculations
  const totalIncome = payments.reduce((sum, p) => p.status === 'Paid' ? sum + p.amount : sum, 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const netOperatingIncome = totalIncome - totalExpenses;
  const collectionRate = Math.round((payments.filter(p => p.status === 'Paid').length / payments.length) * 100) || 0;

  // Filtering
  const displayedPayments = filterProperty === 'all' 
    ? payments 
    : payments.filter(p => p.propertyId === filterProperty);

  const displayedExpenses = filterProperty === 'all' 
    ? expenses 
    : expenses.filter(e => e.propertyId === filterProperty);

  const handleExpenseSubmit = (newExpense: Omit<Expense, 'id'>) => {
    if (onAddExpense) {
      onAddExpense(newExpense);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-6xl mx-auto">
      
      {/* Header / Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-full -translate-y-16 translate-x-16 group-hover:scale-110 transition duration-500"></div>
          <div className="relative z-10">
            <p className="text-sm font-medium text-gray-500 mb-1 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-500" /> Total Income (Nov)
            </p>
            <h3 className="text-3xl font-bold text-gray-800">${totalIncome.toLocaleString()}</h3>
            <p className="text-xs text-green-600 mt-2 font-medium bg-green-50 inline-block px-2 py-1 rounded">
              {collectionRate}% Collection Rate
            </p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-full -translate-y-16 translate-x-16 group-hover:scale-110 transition duration-500"></div>
          <div className="relative z-10">
            <p className="text-sm font-medium text-gray-500 mb-1 flex items-center gap-2">
              <TrendingDown className="w-4 h-4 text-red-500" /> Total Expenses (Nov)
            </p>
            <h3 className="text-3xl font-bold text-gray-800">${totalExpenses.toLocaleString()}</h3>
            <p className="text-xs text-gray-400 mt-2">Does not include capex</p>
          </div>
        </div>

        <div className="bg-indigo-600 p-6 rounded-xl shadow-lg shadow-indigo-200 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white opacity-10 rounded-full -translate-y-16 translate-x-16 blur-xl"></div>
          <div className="relative z-10">
            <p className="text-sm font-medium text-indigo-100 mb-1">Net Operating Income</p>
            <h3 className="text-3xl font-bold">${netOperatingIncome.toLocaleString()}</h3>
            <div className="mt-2 flex items-center gap-2">
              <span className="text-xs bg-indigo-500 px-2 py-1 rounded text-white font-medium flex items-center gap-1">
                <ArrowUpRight className="w-3 h-3" /> 12% vs last month
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col min-h-[500px]">
        
        {/* Controls */}
        <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex bg-gray-100 p-1 rounded-lg w-full sm:w-auto overflow-x-auto">
            <button
              onClick={() => setActiveTab('income')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition whitespace-nowrap ${
                activeTab === 'income' ? 'bg-white shadow text-indigo-600' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Rent Roll
            </button>
            <button
              onClick={() => setActiveTab('expenses')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition whitespace-nowrap ${
                activeTab === 'expenses' ? 'bg-white shadow text-indigo-600' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Expense Log
            </button>
            <button
              onClick={() => setActiveTab('budget')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition whitespace-nowrap flex items-center gap-2 ${
                activeTab === 'budget' ? 'bg-white shadow text-indigo-600' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <PieChart className="w-4 h-4" /> Budgeting
            </button>
          </div>

          {activeTab !== 'budget' && (
            <div className="flex gap-3 w-full sm:w-auto">
              <select 
                value={filterProperty}
                onChange={(e) => setFilterProperty(e.target.value)}
                className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="all">All Properties</option>
                {properties.map(p => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
              <button 
                onClick={() => activeTab === 'expenses' && setIsAddExpenseModalOpen(true)}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition"
              >
                <Plus className="w-4 h-4" /> 
                {activeTab === 'income' ? 'Record Payment' : 'Add Expense'}
              </button>
            </div>
          )}
        </div>

        {/* Content Table */}
        <div className="flex-1">
          {activeTab === 'income' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                    <th className="px-6 py-4 font-semibold">Tenant</th>
                    <th className="px-6 py-4 font-semibold">Property / Unit</th>
                    <th className="px-6 py-4 font-semibold">Due Date</th>
                    <th className="px-6 py-4 font-semibold">Amount</th>
                    <th className="px-6 py-4 font-semibold">Status</th>
                    <th className="px-6 py-4 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {displayedPayments.map(payment => (
                    <tr key={payment.id} className="hover:bg-gray-50 transition group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 text-xs font-bold">
                            {payment.tenantName.charAt(0)}
                          </div>
                          <span className="font-medium text-gray-900">{payment.tenantName}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm">
                          <p className="font-medium text-gray-800">Unit {payment.unitId}</p>
                          <p className="text-xs text-gray-500">{properties.find(p => p.id === payment.propertyId)?.name}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {new Date(payment.date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 font-mono text-sm text-gray-800">
                        ${payment.amount.toLocaleString()}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wide ${
                          payment.status === 'Paid' ? 'bg-green-100 text-green-700' :
                          payment.status === 'Late' ? 'bg-red-100 text-red-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {payment.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-gray-400 hover:text-indigo-600 p-2">
                          <FileText className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'expenses' && (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                    <th className="px-6 py-4 font-semibold">Description</th>
                    <th className="px-6 py-4 font-semibold">Category</th>
                    <th className="px-6 py-4 font-semibold">Property</th>
                    <th className="px-6 py-4 font-semibold">Date</th>
                    <th className="px-6 py-4 font-semibold">Amount</th>
                    <th className="px-6 py-4 font-semibold text-right">Invoice</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {displayedExpenses.map(expense => (
                    <tr key={expense.id} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-4">
                        <p className="font-medium text-gray-900">{expense.description}</p>
                        {expense.ticketId && (
                          <span className="text-xs text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded mt-1 inline-block">
                            Linked to Ticket #{expense.ticketId}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs font-medium">
                          {expense.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {properties.find(p => p.id === expense.propertyId)?.name}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {new Date(expense.date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 font-mono text-sm text-gray-800">
                        -${expense.amount.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-right">
                         <button className="text-indigo-600 hover:text-indigo-800 text-xs font-medium border border-indigo-200 px-3 py-1 rounded hover:bg-indigo-50 transition">
                           View
                         </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'budget' && (
             <div className="p-6">
                <BudgetPlanner 
                   properties={properties}
                   payments={payments}
                   expenses={expenses}
                   budgets={budgets}
                   onUpdateBudget={(b) => setBudgets([...budgets, b])}
                />
             </div>
          )}
        </div>
      </div>

      <AddExpenseModal 
        isOpen={isAddExpenseModalOpen}
        onClose={() => setIsAddExpenseModalOpen(false)}
        onSubmit={handleExpenseSubmit}
        properties={properties}
      />

    </div>
  );
};