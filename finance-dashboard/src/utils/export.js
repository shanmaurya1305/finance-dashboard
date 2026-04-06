export const downloadCSV = (data) => {
  if (!data || !data.length) return;

  const headers = ['Date', 'Category', 'Type', 'Amount'];
  
  const csvContent = [
    headers.join(','),
    ...data.map(row => {
      // Escape category names if they contain commas
      const escapedCategory = row.category.includes(',') ? `"${row.category}"` : row.category;
      return `${row.date},${escapedCategory},${row.type},${row.amount}`;
    })
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  
  const link = document.createElement('a');
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `transactions_export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};
