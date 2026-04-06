import { useMemo } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { getCategoryData } from '../../utils/calculations';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { motion } from 'framer-motion';

const COLORS = ['#ef4444', '#f59e0b', '#3b82f6', '#8b5cf6', '#ec4899', '#10b981'];

export default function CategoryChart() {
  const { transactions } = useFinance();
  const data = useMemo(() => getCategoryData(transactions), [transactions]);

  if (data.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="glass rounded-2xl p-6 h-[400px] flex flex-col items-center justify-center"
      >
        <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-2 font-sans">Expense by Category</h3>
        <p className="text-slate-500 dark:text-slate-400">No expense data available</p>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass rounded-2xl p-6 h-[400px]"
    >
      <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-6 font-sans">Expense by Category</h3>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="45%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={5}
            dataKey="value"
            stroke="none"
            animationDuration={1500}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ backgroundColor: 'var(--card-bg, #1e293b)', border: 'none', borderRadius: '8px', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
            itemStyle={{ color: 'var(--text-color, #e2e8f0)' }}
            formatter={(value) => [`₹${value.toLocaleString()}`, 'Amount']}
          />
          <Legend 
            wrapperStyle={{ paddingTop: '20px' }}
            formatter={(value) => <span className="text-slate-600 dark:text-slate-300">{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
