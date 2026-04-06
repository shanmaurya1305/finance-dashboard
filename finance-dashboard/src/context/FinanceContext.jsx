import { createContext, useContext, useState, useEffect } from 'react';
import { fetchTransactions, saveTransaction } from '../services/api';

const FinanceContext = createContext();

export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Theme State
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('finance-theme') || 'dark';
  });
  
  const [role, setRole] = useState('Admin'); // 'Admin' or 'Viewer'
  const [filters, setFilters] = useState({ 
    search: '', 
    type: 'All', 
    sort: 'date-desc',
    startDate: '',
    endDate: ''
  });

  // Load Transactions once on mount
  useEffect(() => {
    const load = async () => {
      setIsLoading(true);
      const data = await fetchTransactions();
      setTransactions(data);
      setIsLoading(false);
    };
    load();
  }, []);

  // Manage Theme Class
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    localStorage.setItem('finance-theme', theme);
  }, [theme]);

  const addTransaction = async (transaction) => {
    // Optimistic UI could be implemented here, but we will wait for save
    setIsLoading(true);
    const updated = await saveTransaction(transaction, transactions);
    setTransactions(updated);
    setIsLoading(false);
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const getFilteredTransactions = () => {
    let result = [...transactions];
    
    // Search
    if (filters.search) {
      result = result.filter(t => 
        t.category.toLowerCase().includes(filters.search.toLowerCase())
      );
    }
    
    // Type Filter
    if (filters.type !== 'All') {
      result = result.filter(t => t.type === filters.type.toLowerCase());
    }

    // Date Filters
    if (filters.startDate) {
      result = result.filter(t => new Date(t.date) >= new Date(filters.startDate));
    }
    if (filters.endDate) {
      result = result.filter(t => new Date(t.date) <= new Date(filters.endDate));
    }

    // Sort
    result.sort((a, b) => {
      if (filters.sort === 'date-desc') return new Date(b.date) - new Date(a.date);
      if (filters.sort === 'date-asc') return new Date(a.date) - new Date(b.date);
      if (filters.sort === 'amount-desc') return b.amount - a.amount;
      if (filters.sort === 'amount-asc') return a.amount - b.amount;
      return 0;
    });

    return result;
  };

  return (
    <FinanceContext.Provider value={{
      transactions,
      isLoading,
      addTransaction,
      role,
      setRole,
      filters,
      setFilters,
      getFilteredTransactions,
      theme,
      toggleTheme
    }}>
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinance() {
  return useContext(FinanceContext);
}
