export const calculateFinancials = (transactions) => {
  let income = 0;
  let expense = 0;
  
  // Highest spending category
  const categorySpending = {};

  transactions.forEach(t => {
    if (t.type === 'income') {
      income += Number(t.amount);
    } else if (t.type === 'expense') {
      expense += Number(t.amount);
      
      if (!categorySpending[t.category]) {
        categorySpending[t.category] = 0;
      }
      categorySpending[t.category] += Number(t.amount);
    }
  });

  const balance = income - expense;
  
  let highestCategory = 'N/A';
  let highestAmount = 0;
  
  Object.keys(categorySpending).forEach(cat => {
    if (categorySpending[cat] > highestAmount) {
      highestAmount = categorySpending[cat];
      highestCategory = cat;
    }
  });

  return {
    income,
    expense,
    balance,
    highestCategory: { name: highestCategory, amount: highestAmount },
    savings: Math.max(0, balance)
  };
};

// Transform data for pie chart
export const getCategoryData = (transactions) => {
  const expenseData = {};
  transactions.forEach(t => {
    if (t.type === 'expense') {
      expenseData[t.category] = (expenseData[t.category] || 0) + Number(t.amount);
    }
  });
  
  return Object.keys(expenseData).map(name => ({
    name,
    value: expenseData[name]
  })).sort((a, b) => b.value - a.value);
};

// Transform data for line chart display
// Grouping by date conceptually
export const getBalanceTrendData = (transactions) => {
  // Sort transactions by date ascending
  const sorted = [...transactions].sort((a, b) => new Date(a.date) - new Date(b.date));
  
  let currentBalance = 0;
  const trend = [];
  
  sorted.forEach(t => {
    if (t.type === 'income') {
      currentBalance += Number(t.amount);
    } else {
      currentBalance -= Number(t.amount);
    }
    
    // format date nicely
    const dateObj = new Date(t.date);
    const formattedDate = `${dateObj.getDate()} ${dateObj.toLocaleString('en', { month: 'short' })}`;

    trend.push({
      date: formattedDate,
      balance: currentBalance,
      amount: t.amount,
      type: t.type
    });
  });
  
  return trend;
};
