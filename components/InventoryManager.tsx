import React, { useState } from 'react';
import { InventoryItem } from '../types';
import { 
  Package, 
  Search, 
  Filter, 
  AlertTriangle, 
  Plus, 
  Minus, 
  DollarSign, 
  BarChart2, 
  ArrowDown, 
  ArrowUp 
} from 'lucide-react';

interface InventoryManagerProps {
  inventory: InventoryItem[];
}

export const InventoryManager: React.FC<InventoryManagerProps> = ({ inventory: initialInventory }) => {
  const [inventory, setInventory] = useState<InventoryItem[]>(initialInventory);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');

  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || item.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const lowStockItems = inventory.filter(i => i.quantity <= i.reorderPoint);
  const totalValue = inventory.reduce((sum, i) => sum + (i.quantity * i.unitCost), 0);

  const adjustStock = (id: string, amount: number) => {
    setInventory(inventory.map(item => 
      item.id === id ? { ...item, quantity: Math.max(0, item.quantity + amount) } : item
    ));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fadeIn h-full flex flex-col">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Inventory & Supply Chain</h2>
          <p className="text-gray-500">Track maintenance supplies and reorder levels.</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg font-bold shadow-lg shadow-indigo-200 transition flex items-center gap-2">
          <Plus className="w-5 h-5" /> Add Item
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
         <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-lg"><Package className="w-6 h-6" /></div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase">Total SKUs</p>
              <h3 className="text-2xl font-bold text-gray-800">{inventory.length}</h3>
            </div>
         </div>
         <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4 border-l-4 border-l-green-500">
            <div className="p-3 bg-green-50 text-green-600 rounded-lg"><DollarSign className="w-6 h-6" /></div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase">Stock Value</p>
              <h3 className="text-2xl font-bold text-gray-800">${totalValue.toLocaleString()}</h3>
            </div>
         </div>
         <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center gap-4 border-l-4 border-l-red-500">
            <div className="p-3 bg-red-50 text-red-600 rounded-lg"><AlertTriangle className="w-6 h-6" /></div>
            <div>
              <p className="text-xs text-gray-500 font-bold uppercase">Low Stock Alerts</p>
              <h3 className="text-2xl font-bold text-red-600">{lowStockItems.length}</h3>
            </div>
         </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col min-h-[500px]">
        
        {/* Controls */}
        <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
           <div className="relative w-full sm:w-auto">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search by item name or SKU..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 bg-gray-50 border-transparent rounded-lg text-sm focus:bg-white focus:ring-2 focus:ring-indigo-500 transition w-full sm:w-72"
              />
           </div>
           
           <div className="flex gap-2 w-full sm:w-auto">
             <select 
               value={filterCategory}
               onChange={(e) => setFilterCategory(e.target.value)}
               className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
             >
               <option value="All">All Categories</option>
               <option value="HVAC">HVAC</option>
               <option value="Plumbing">Plumbing</option>
               <option value="Electrical">Electrical</option>
               <option value="Paint">Paint</option>
               <option value="General">General</option>
             </select>
             <button className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50">
               <Filter className="w-4 h-4" /> Filter
             </button>
           </div>
        </div>

        {/* List */}
        <div className="overflow-x-auto">
           <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                  <th className="px-6 py-4 font-semibold">Item Details</th>
                  <th className="px-6 py-4 font-semibold">Category</th>
                  <th className="px-6 py-4 font-semibold">In Stock</th>
                  <th className="px-6 py-4 font-semibold">Value</th>
                  <th className="px-6 py-4 font-semibold">Location</th>
                  <th className="px-6 py-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                 {filteredInventory.map(item => {
                    const isLowStock = item.quantity <= item.reorderPoint;
                    const stockPercentage = Math.min(100, (item.quantity / (item.reorderPoint * 2)) * 100);

                    return (
                      <tr key={item.id} className="hover:bg-gray-50 transition group">
                         <td className="px-6 py-4">
                            <p className="font-bold text-gray-900">{item.name}</p>
                            <p className="text-xs text-gray-500 font-mono">SKU: {item.sku}</p>
                         </td>
                         <td className="px-6 py-4">
                            <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600 font-medium">
                              {item.category}
                            </span>
                         </td>
                         <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                               <div className={`text-sm font-bold ${isLowStock ? 'text-red-600' : 'text-gray-800'}`}>
                                 {item.quantity}
                               </div>
                               {isLowStock && (
                                 <span className="text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded font-bold uppercase">Low</span>
                               )}
                            </div>
                            <div className="w-24 h-1.5 bg-gray-100 rounded-full mt-1 overflow-hidden">
                               <div 
                                 className={`h-full rounded-full ${isLowStock ? 'bg-red-500' : 'bg-green-500'}`} 
                                 style={{ width: `${stockPercentage}%` }}
                               ></div>
                            </div>
                         </td>
                         <td className="px-6 py-4 text-sm font-medium text-gray-700">
                            ${(item.quantity * item.unitCost).toFixed(2)}
                            <p className="text-[10px] text-gray-400 font-normal">${item.unitCost.toFixed(2)} / unit</p>
                         </td>
                         <td className="px-6 py-4 text-xs text-gray-500">
                            {item.location}
                         </td>
                         <td className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition">
                               <button 
                                 onClick={() => adjustStock(item.id, -1)}
                                 className="p-1.5 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded"
                                 title="Use Item"
                               >
                                 <Minus className="w-4 h-4" />
                               </button>
                               <button 
                                 onClick={() => adjustStock(item.id, 1)}
                                 className="p-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded"
                                 title="Restock"
                               >
                                 <Plus className="w-4 h-4" />
                               </button>
                            </div>
                         </td>
                      </tr>
                    );
                 })}
              </tbody>
           </table>
           {filteredInventory.length === 0 && (
             <div className="text-center py-12 text-gray-400">
               No items found matching your criteria.
             </div>
           )}
        </div>

      </div>
    </div>
  );
};