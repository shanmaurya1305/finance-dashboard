import { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { downloadCSV } from '../utils/export';
import { Search, Filter, Plus, ArrowDown, ArrowUp, X, Download, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function TransactionTable() {
  const { role, filters, setFilters, getFilteredTransactions, addTransaction } = useFinance();
  const transactions = getFilteredTransactions();
  const [showModal, setShowModal] = useState(false);
  const [newTx, setNewTx] = useState({ date: '', amount: '', category: '', type: 'expense' });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newTx.date || !newTx.amount || !newTx.category) return;
    addTransaction({
      ...newTx,
      amount: Number(newTx.amount),
    });
    setShowModal(false);
    setNewTx({ date: '', amount: '', category: '', type: 'expense' });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="glass rounded-2xl p-6"
    >
      <div className="flex flex-col xl:flex-row xl:items-center justify-between mb-6 gap-4">
        <h3 className="text-xl font-bold text-slate-800 dark:text-white">Recent Transactions</h3>
        
        <div className="flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text"
              placeholder="Search category..."
              className="bg-slate-100 dark:bg-card-dark/50 border border-slate-300 dark:border-slate-700 text-sm rounded-lg text-slate-800 dark:text-white pl-9 pr-4 py-2 focus:outline-none focus:border-primary transition-colors"
              value={filters.search}
              onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
            />
          </div>

          {/* Date Filters */}
          <div className="flex items-center gap-2 bg-slate-100 dark:bg-card-dark/50 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-1.5 min-w-[280px]">
            <Calendar className="text-slate-400" size={16} />
            <input 
              type="date"
              className="bg-transparent text-sm w-full outline-none text-slate-700 dark:text-slate-200"
              value={filters.startDate}
              onChange={(e) => setFilters(prev => ({ ...prev, startDate: e.target.value }))}
            />
            <span className="text-slate-400 text-sm">-</span>
            <input 
              type="date"
              className="bg-transparent text-sm w-full outline-none text-slate-700 dark:text-slate-200"
              value={filters.endDate}
              onChange={(e) => setFilters(prev => ({ ...prev, endDate: e.target.value }))}
            />
          </div>

          {/* Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <select
              className="appearance-none bg-slate-100 dark:bg-card-dark/50 border border-slate-300 dark:border-slate-700 text-sm rounded-lg text-slate-800 dark:text-white pl-9 pr-8 py-2 focus:outline-none focus:border-primary transition-colors cursor-pointer"
              value={filters.type}
              onChange={(e) => setFilters(prev => ({ ...prev, type: e.target.value }))}
            >
              <option value="All">All Types</option>
              <option value="Income">Income</option>
              <option value="Expense">Expense</option>
            </select>
          </div>

          {/* Export Button */}
          <button 
            onClick={() => downloadCSV(transactions)}
            title="Export CSV"
            className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-2 rounded-lg text-sm font-semibold transition-colors shadow-lg shadow-emerald-500/20"
          >
            <Download size={16} />
            <span className="hidden sm:inline">Export</span>
          </button>

          {/* Add Button for Admin */}
          {role === 'Admin' && (
            <button 
              onClick={() => setShowModal(true)}
              className="flex items-center gap-2 bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors shadow-lg shadow-primary/20"
            >
              <Plus size={16} />
              Add
            </button>
          )}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-700 dark:text-slate-300">
          <thead className="text-xs text-slate-500 dark:text-slate-400 bg-slate-200 dark:bg-slate-800/50 uppercase">
            <tr>
              <th className="px-6 py-4 font-medium rounded-tl-xl">Date</th>
              <th className="px-6 py-4 font-medium">Category</th>
              <th className="px-6 py-4 font-medium">Type</th>
              <th className="px-6 py-4 font-medium rounded-tr-xl">Amount</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {transactions.length === 0 ? (
                <motion.tr initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <td colSpan="4" className="text-center py-8 text-slate-500">No transactions found</td>
                </motion.tr>
              ) : (
                transactions.map(t => (
                  <motion.tr 
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    key={t.id} 
                    className="border-b border-slate-200 dark:border-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">{new Date(t.date).toLocaleDateString()}</td>
                    <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-200">{t.category}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                        t.type === 'income' ? 'bg-income/10 text-income' : 'bg-expense/10 text-expense'
                      }`}>
                        {t.type === 'income' ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
                        {t.type.charAt(0).toUpperCase() + t.type.slice(1)}
                      </span>
                    </td>
                    <td className={`px-6 py-4 font-bold ${
                      t.type === 'income' ? 'text-income' : 'text-slate-800 dark:text-slate-200'
                    }`}>
                      {t.type === 'income' ? '+' : '-'}₹{t.amount.toLocaleString()}
                    </td>
                  </motion.tr>
                ))
              )}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* Add Transaction Modal */}
      <AnimatePresence>
        {showModal && role === 'Admin' && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass w-full max-w-md rounded-2xl p-6 relative"
            >
              <button 
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6">Add Transaction</h3>
              
              <form onSubmit={handleAdd} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">Type</label>
                  <select 
                    className="w-full bg-slate-100 dark:bg-card-dark/50 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-800 dark:text-white px-4 py-2 focus:outline-none focus:border-primary"
                    value={newTx.type}
                    onChange={e => setNewTx({...newTx, type: e.target.value})}
                  >
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">Date</label>
                  <input 
                    type="date"
                    required
                    className="w-full bg-slate-100 dark:bg-card-dark/50 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-800 dark:text-white px-4 py-2 focus:outline-none focus:border-primary"
                    value={newTx.date}
                    onChange={e => setNewTx({...newTx, date: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">Category</label>
                  <input 
                    type="text"
                    required
                    placeholder="e.g. Salary, Groceries"
                    className="w-full bg-slate-100 dark:bg-card-dark/50 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-800 dark:text-white px-4 py-2 focus:outline-none focus:border-primary"
                    value={newTx.category}
                    onChange={e => setNewTx({...newTx, category: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">Amount (₹)</label>
                  <input 
                    type="number"
                    required
                    min="1"
                    placeholder="0.00"
                    className="w-full bg-slate-100 dark:bg-card-dark/50 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-800 dark:text-white px-4 py-2 focus:outline-none focus:border-primary"
                    value={newTx.amount}
                    onChange={e => setNewTx({...newTx, amount: e.target.value})}
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-3 rounded-xl mt-6 transition-colors shadow-lg shadow-primary/20"
                >
                  Save Transaction
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
