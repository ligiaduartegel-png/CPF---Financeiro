// Utility functions for financial calculations and formatting

/**
 * Format number as Brazilian currency (R$)
 */
export const formatCurrency = (value) => {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    }).format(value);
};

/**
 * Format date to Brazilian format
 */
export const formatDate = (date) => {
    return new Intl.DateFormat('pt-BR').format(new Date(date));
};

/**
 * Calculate total for transactions
 */
export const calculateTotal = (transactions, type = null) => {
    return transactions
        .filter(t => type === null || t.type === type)
        .reduce((sum, t) => sum + t.amount, 0);
};

/**
 * Calculate balance (income - expenses)
 */
export const calculateBalance = (transactions) => {
    const income = calculateTotal(transactions, 'income');
    const expenses = calculateTotal(transactions, 'expense');
    return income - expenses;
};

/**
 * Group transactions by category
 */
export const groupByCategory = (transactions, type = null) => {
    const filtered = type ? transactions.filter(t => t.type === type) : transactions;

    return filtered.reduce((acc, transaction) => {
        const category = transaction.category;
        if (!acc[category]) {
            acc[category] = {
                category,
                total: 0,
                count: 0,
                transactions: []
            };
        }
        acc[category].total += transaction.amount;
        acc[category].count += 1;
        acc[category].transactions.push(transaction);
        return acc;
    }, {});
};

/**
 * Get balance evolution for the last N months
 */
export const getBalanceEvolution = (transactions, months = 6) => {
    const now = new Date();
    const evolution = [];

    for (let i = months - 1; i >= 0; i--) {
        const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const monthTransactions = transactions.filter(t => {
            const tDate = new Date(t.date);
            return tDate.getMonth() === date.getMonth() &&
                tDate.getFullYear() === date.getFullYear();
        });

        const income = calculateTotal(monthTransactions, 'income');
        const expenses = calculateTotal(monthTransactions, 'expense');
        const balance = income - expenses;

        evolution.push({
            month: date.toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' }),
            income,
            expenses,
            balance,
            date: date.toISOString()
        });
    }

    return evolution;
};

/**
 * Get current month transactions
 */
export const getCurrentMonthTransactions = (transactions) => {
    const now = new Date();
    return transactions.filter(t => {
        const tDate = new Date(t.date);
        return tDate.getMonth() === now.getMonth() &&
            tDate.getFullYear() === now.getFullYear();
    });
};

/**
 * Calculate savings rate (percentage of income saved)
 */
export const calculateSavingsRate = (income, expenses) => {
    if (income === 0) return 0;
    return ((income - expenses) / income) * 100;
};

/**
 * Get financial health status based on savings rate
 */
export const getFinancialHealth = (savingsRate) => {
    if (savingsRate >= 30) return { status: 'excellent', color: 'savings', label: 'Excelente' };
    if (savingsRate >= 20) return { status: 'good', color: 'income', label: 'Bom' };
    if (savingsRate >= 10) return { status: 'fair', color: 'yellow', label: 'Regular' };
    if (savingsRate >= 0) return { status: 'poor', color: 'orange', label: 'Atenção' };
    return { status: 'critical', color: 'expense', label: 'Crítico' };
};

/**
 * Calculate monthly amount needed to reach a goal
 */
export const calculateMonthlyGoalAmount = (currentAmount, targetAmount, deadline) => {
    const now = new Date();
    const deadlineDate = new Date(deadline);
    const monthsRemaining = Math.max(1,
        (deadlineDate.getFullYear() - now.getFullYear()) * 12 +
        (deadlineDate.getMonth() - now.getMonth())
    );

    const remaining = targetAmount - currentAmount;
    return Math.max(0, remaining / monthsRemaining);
};

/**
 * Calculate goal progress percentage
 */
export const calculateGoalProgress = (currentAmount, targetAmount) => {
    if (targetAmount === 0) return 0;
    return Math.min(100, (currentAmount / targetAmount) * 100);
};

/**
 * Filter transactions by criteria
 */
export const filterTransactions = (transactions, filters) => {
    return transactions.filter(transaction => {
        // Filter by search term
        if (filters.search && !transaction.description.toLowerCase().includes(filters.search.toLowerCase())) {
            return false;
        }

        // Filter by type
        if (filters.type && transaction.type !== filters.type) {
            return false;
        }

        // Filter by category
        if (filters.category && transaction.category !== filters.category) {
            return false;
        }

        // Filter by date range
        if (filters.startDate) {
            const transactionDate = new Date(transaction.date);
            const startDate = new Date(filters.startDate);
            if (transactionDate < startDate) {
                return false;
            }
        }

        if (filters.endDate) {
            const transactionDate = new Date(transaction.date);
            const endDate = new Date(filters.endDate);
            if (transactionDate > endDate) {
                return false;
            }
        }

        return true;
    });
};

/**
 * Export data to CSV
 */
export const exportToCSV = (transactions) => {
    const headers = ['Data', 'Descrição', 'Categoria', 'Tipo', 'Valor'];
    const rows = transactions.map(t => [
        formatDate(t.date),
        t.description,
        t.category,
        t.type === 'income' ? 'Receita' : 'Despesa',
        t.amount.toFixed(2)
    ]);

    const csvContent = [
        headers.join(','),
        ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', `transacoes_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

/**
 * Sort transactions by date (newest first)
 */
export const sortTransactionsByDate = (transactions) => {
    return [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date));
};
