import { useFinance } from '../context/FinanceContext';
import { User, ShieldAlert } from 'lucide-react';

export default function RoleToggle() {
  const { role, setRole } = useFinance();

  return (
    <div className="flex items-center space-x-2 bg-slate-100 dark:bg-card-dark px-4 py-2 rounded-full border border-slate-300 dark:border-slate-700/50 shadow-sm transition-all duration-300">
      <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Role:</span>
      <button
        onClick={() => setRole('Viewer')}
        className={`flex items-center px-3 py-1 text-sm font-semibold rounded-full transition-all duration-300 ${
          role === 'Viewer' ? 'bg-primary text-white shadow-md shadow-primary/20' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
        }`}
      >
        <User size={14} className="mr-1.5" />
        Viewer
      </button>
      <button
        onClick={() => setRole('Admin')}
        className={`flex items-center px-3 py-1 text-sm font-semibold rounded-full transition-all duration-300 ${
          role === 'Admin' ? 'bg-primary text-white shadow-md shadow-primary/20' : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
        }`}
      >
        <ShieldAlert size={14} className="mr-1.5" />
        Admin
      </button>
    </div>
  );
}
