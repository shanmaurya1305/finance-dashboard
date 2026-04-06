import { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { calculateFinancials } from '../utils/calculations';
import { TrendingUp, Award, PiggyBank } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Insights() {
  const { transactions } = useFinance();
  const res = useMemo(() => calculateFinancials(transactions), [transactions]);

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="glass rounded-2xl p-6 h-full"
    >
      <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6 border-b border-slate-200 dark:border-slate-700/50 pb-4">
        Financial Insights
      </h3>
      
      <div className="space-y-6">
        <div className="flex items-start space-x-4">
          <div className="p-3 bg-red-500/10 rounded-xl mt-1">
            <TrendingUp className="text-red-500 dark:text-red-400" size={20} />
          </div>
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Highest Spending Category</p>
            <p className="text-lg font-bold text-slate-800 dark:text-white mt-1">
              {res.highestCategory.name} <span className="text-sm font-normal text-slate-500 dark:text-slate-400 ml-2">(₹{res.highestCategory.amount.toLocaleString()})</span>
            </p>
          </div>
        </div>

        <div className="flex items-start space-x-4">
          <div className="p-3 bg-blue-500/10 rounded-xl mt-1">
            <Award className="text-blue-500 dark:text-blue-400" size={20} />
          </div>
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Total Monthly Expense</p>
            <p className="text-lg font-bold text-slate-800 dark:text-white mt-1">
              ₹{res.expense.toLocaleString()}
            </p>
          </div>
        </div>

        <div className="flex items-start space-x-4">
          <div className="p-3 bg-emerald-500/10 rounded-xl mt-1">
            <PiggyBank className="text-emerald-500 dark:text-emerald-400" size={20} />
          </div>
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Monthly Savings</p>
            <p className="text-lg font-bold text-slate-800 dark:text-white mt-1">
              ₹{res.savings.toLocaleString()} <span className="text-sm font-normal text-emerald-500 ml-2">saved!</span>
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
