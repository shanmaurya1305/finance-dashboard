import { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { calculateFinancials } from '../utils/calculations';
import Navbar from '../components/Navbar';
import SummaryCard from '../components/SummaryCard';
import BalanceChart from '../components/Charts/BalanceChart';
import CategoryChart from '../components/Charts/CategoryChart';
import TransactionTable from '../components/TransactionTable';
import Insights from '../components/Insights';
import { IndianRupee, ArrowDownCircle, ArrowUpCircle, Loader2 } from 'lucide-react';

export default function Dashboard() {
  const { transactions, isLoading } = useFinance();
  const summary = useMemo(() => calculateFinancials(transactions), [transactions]);

  if (isLoading && transactions.length === 0) {
    return (
      <div className="min-h-screen relative flex flex-col pt-32 items-center text-slate-800 dark:text-slate-100 transition-colors duration-300">
        <Loader2 className="animate-spin text-primary mb-4" size={48} />
        <p className="text-lg font-medium animate-pulse text-slate-500">Loading your finances...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative text-slate-800 dark:text-slate-100 font-sans pb-12 transition-colors duration-300 overflow-hidden">
      
      {/* Floating Background Gradients */}
      <div className="fixed top-[-10%] left-[-10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] rounded-full bg-blue-300/30 dark:bg-primary/10 blur-[120px] pointer-events-none animate-float z-0"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] max-w-[800px] max-h-[800px] rounded-full bg-emerald-300/30 dark:bg-emerald-500/10 blur-[150px] pointer-events-none animate-float-delayed z-0"></div>
      
      <div className="relative z-10">
        <Navbar />

      <main className="container mx-auto px-6 relative z-10">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <SummaryCard 
            title="Total Balance" 
            amount={summary.balance} 
            icon={IndianRupee} 
            trend={12} 
            type="balance"
            delay={0}
          />
          <SummaryCard 
            title="Total Income" 
            amount={summary.income} 
            icon={ArrowUpCircle} 
            trend={5} 
            type="income"
            delay={0.1}
          />
          <SummaryCard 
            title="Total Expense" 
            amount={summary.expense} 
            icon={ArrowDownCircle} 
            trend={-2} 
            type="expense"
            delay={0.2}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Charts Section */}
          <div className="lg:col-span-2 grid grid-cols-1 xl:grid-cols-2 gap-6">
            <BalanceChart />
            <CategoryChart />
          </div>

          {/* Insights Section */}
          <div className="lg:col-span-1">
            <Insights />
          </div>
        </div>

        {/* Transactions Table */}
        <div className="grid grid-cols-1">
          <TransactionTable />
        </div>
      </main>
      </div>
    </div>
  );
}
