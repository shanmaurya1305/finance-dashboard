import { motion } from 'framer-motion';

export default function SummaryCard({ title, amount, icon: Icon, trend, type, delay = 0 }) {
  const isIncome = type === 'income';
  const isExpense = type === 'expense';
  
  const textColor = isIncome ? 'text-income' : isExpense ? 'text-expense' : 'text-primary';
  const bgColor = isIncome ? 'bg-income/10' : isExpense ? 'bg-expense/10' : 'bg-primary/10';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="glass rounded-2xl p-6 relative overflow-hidden group hover:border-slate-300 dark:hover:border-slate-600 transition-colors duration-300"
    >
      <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full ${bgColor} blur-2xl group-hover:blur-3xl transition-all opacity-50`}></div>
      
      <div className="relative z-10 flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-2">{title}</p>
          <h3 className="text-3xl font-bold text-slate-800 dark:text-white tracking-tight">
            ₹{amount.toLocaleString('en-IN')}
          </h3>
        </div>
        <div className={`p-3 rounded-xl ${bgColor}`}>
          <Icon className={textColor} size={24} />
        </div>
      </div>
      
      {trend !== undefined && (
        <div className="relative z-10 mt-4 flex items-center space-x-2">
          <span className={`text-sm font-medium ${trend >= 0 ? 'text-income' : 'text-expense'}`}>
            {trend >= 0 ? '+' : ''}{trend}%
          </span>
          <span className="text-sm text-slate-400 dark:text-slate-500">vs last month</span>
        </div>
      )}
    </motion.div>
  );
}
