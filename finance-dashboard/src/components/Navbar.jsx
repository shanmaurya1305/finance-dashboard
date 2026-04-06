import RoleToggle from './RoleToggle';
import { useFinance } from '../context/FinanceContext';
import { Wallet, Sun, Moon } from 'lucide-react';

export default function Navbar() {
  const { theme, toggleTheme } = useFinance();

  return (
    <nav className="sticky top-0 z-50 glass border-b-0 mb-8 pt-4 pb-4">
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-tr from-primary to-indigo-500 rounded-xl shadow-lg shadow-primary/20">
            <Wallet className="text-white" size={24} />
          </div>
          <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-500 dark:from-white dark:to-slate-400">
            FinDash
          </h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <button 
            onClick={toggleTheme}
            className="p-2.5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors shadow-sm"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <RoleToggle />
        </div>
      </div>
    </nav>
  );
}
