import React, { useState } from 'react';
import { AlertCircle, AlertTriangle, CheckCircle } from 'lucide-react';
import Card from '../ui/Card';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { useFinance } from '../../context/FinanceContext';
import { getCurrentMonthTransactions, calculateTotal, formatCurrency } from '../../utils/calculations';
import { getCategoryName, CATEGORIES } from '../../utils/sampleData';

const BudgetManager = () => {
    const { transactions, budgets, updateBudget, deleteBudget } = useFinance();
    const currentMonthTransactions = getCurrentMonthTransactions(transactions);

    const [newBudget, setNewBudget] = useState({
        category: '',
        limit: '',
    });

    // Calculate actual spending per category
    const categorySpending = {};
    currentMonthTransactions
        .filter(t => t.type === 'expense')
        .forEach(t => {
            categorySpending[t.category] = (categorySpending[t.category] || 0) + t.amount;
        });

    // Merge budgets with actual spending
    const budgetData = budgets.map(budget => ({
        ...budget,
        spent: categorySpending[budget.category] || 0,
        percentage: budget.limit > 0 ? (categorySpending[budget.category] || 0) / budget.limit * 100 : 0,
    }));

    const handleAddBudget = (e) => {
        e.preventDefault();
        if (newBudget.category && parseFloat(newBudget.limit) > 0) {
            updateBudget(newBudget.category, parseFloat(newBudget.limit));
            setNewBudget({ category: '', limit: '' });
        }
    };

    const getProgressColor = (percentage) => {
        if (percentage >= 100) return 'bg-red-500';
        if (percentage >= 80) return 'bg-orange-500';
        return 'bg-green-500';
    };

    const getAlertIcon = (percentage) => {
        if (percentage >= 100) return <AlertCircle className="text-red-600 dark:text-red-400" size={20} />;
        if (percentage >= 80) return <AlertTriangle className="text-orange-600 dark:text-orange-400" size={20} />;
        return <CheckCircle className="text-green-600 dark:text-green-400" size={20} />;
    };

    // Get expense categories that don't have budgets yet
    const expenseCategories = Object.entries(CATEGORIES)
        .filter(([_, cat]) => cat.type === 'expense')
        .filter(([key]) => !budgets.find(b => b.category === key));

    return (
        <Card className="animate-slide-up">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-6">
                Orçamentos por Categoria
            </h3>

            {/* Add new budget */}
            <form onSubmit={handleAddBudget} className="mb-6 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-3">
                    Adicionar Orçamento
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <select
                        value={newBudget.category}
                        onChange={(e) => setNewBudget(prev => ({ ...prev, category: e.target.value }))}
                        className="px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600"
                    >
                        <option value="">Selecione uma categoria...</option>
                        {expenseCategories.map(([key, cat]) => (
                            <option key={key} value={key}>
                                {cat.name}
                            </option>
                        ))}
                    </select>
                    <input
                        type="number"
                        step="0.01"
                        min="0"
                        placeholder="Limite (R$)"
                        value={newBudget.limit}
                        onChange={(e) => setNewBudget(prev => ({ ...prev, limit: e.target.value }))}
                        className="px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600"
                    />
                    <Button type="submit" variant="primary" size="sm">
                        Adicionar
                    </Button>
                </div>
            </form>

            {/* Budget list */}
            <div className="space-y-4">
                {budgetData.length === 0 ? (
                    <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                        Nenhum orçamento definido
                    </div>
                ) : (
                    budgetData.map((budget) => (
                        <div key={budget.category} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-2">
                                    {getAlertIcon(budget.percentage)}
                                    <span className="font-medium text-gray-900 dark:text-gray-100">
                                        {getCategoryName(budget.category)}
                                    </span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="text-sm text-gray-600 dark:text-gray-400">
                                        {formatCurrency(budget.spent)} / {formatCurrency(budget.limit)}
                                    </span>
                                    <button
                                        onClick={() => deleteBudget(budget.category)}
                                        className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 text-sm"
                                    >
                                        Remover
                                    </button>
                                </div>
                            </div>

                            {/* Progress bar */}
                            <div className="relative w-full h-3 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                                <div
                                    className={`h-full ${getProgressColor(budget.percentage)} transition-all duration-500`}
                                    style={{ width: `${Math.min(budget.percentage, 100)}%` }}
                                />
                            </div>

                            <div className="mt-2 flex justify-between text-xs">
                                <span className="text-gray-600 dark:text-gray-400">
                                    {budget.percentage.toFixed(1)}% utilizado
                                </span>
                                {budget.percentage >= 80 && (
                                    <span className={budget.percentage >= 100 ? 'text-red-600 dark:text-red-400 font-semibold' : 'text-orange-600 dark:text-orange-400'}>
                                        {budget.percentage >= 100 ? 'Orçamento excedido!' : 'Atenção: próximo do limite'}
                                    </span>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </Card>
    );
};

export default BudgetManager;
