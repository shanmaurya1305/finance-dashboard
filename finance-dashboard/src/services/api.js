import { transactions as initialTransactions } from '../data/transactions';

const STORAGE_KEY = 'finance-transactions';

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const fetchTransactions = async () => {
  await delay(500); // Simulate network latency
  
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    return JSON.parse(saved);
  }
  
  // Initialize and save defaults if empty
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialTransactions));
  return initialTransactions;
};

export const saveTransaction = async (transaction, currentTransactions) => {
  await delay(500); // Simulate network latency
  
  const newTransactions = [{ ...transaction, id: Date.now() }, ...currentTransactions];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newTransactions));
  
  return newTransactions;
};
