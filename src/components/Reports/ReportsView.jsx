import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Card from '../ui/Card';
import { Select } from '../ui/Input';
import { useFinance } from '../../context/FinanceContext';
import {
    groupByCategory,
    getCurrentMonthTransactions,
    formatCurrency,
    calculateTotal,
    calculateSavingsRate
} from '../../utils/calculations';
import { getCategoryName } from '../../utils/sampleData';

const ReportsView = () => {
    const { transactions } = useFinance();
    const [period, setPeriod] = useState('monthly');

    const currentMonthTransactions = getCurrentMonthTransactions(transactions);
    const expensesByCategory = groupByCategory(currentMonthTransactions, 'expense');

    // Prepare data for chart
    const chartData = Object.values(expensesByCategory)
        .map(cat => ({
            category: getCategoryName(cat.category),
            value: cat.total,
        }))
        .sort((a, b) => b.value - a.value);

    // Calculate totals
    const totalIncome = calculateTotal(currentMonthTransactions, 'income');
    const totalExpenses = calculateTotal(currentMonthTransactions, 'expense');
    const savingsRate = calculateSavingsRate(totalIncome, totalExpenses);

    // Top expenses
    const topExpenses = currentMonthTransactions
        .filter(t => t.type === 'expense')
        .sort((a, b) => b.amount - a.amount)
        .slice(0, 5);

    return (
        <div className="space-y-6">
            <Card className="animate-slide-up">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        Relatórios e Análises
                    </h3>
                    <Select
                        value={period}
                        onChange={(e) => setPeriod(e.target.value)}
                        className="w-48"
                    >
                        <option value="monthly">Mensal</option>
                        <option value="quarterly">Trimestral</option>
                        <option value="annual">Anual</option>
                    </Select>
                </div>

                {/* Summary Stats */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total de Receitas</p>
                        <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                            {formatCurrency(totalIncome)}
                        </p>
                    </div>
                    <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total de Despesas</p>
                        <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                            {formatCurrency(totalExpenses)}
                        </p>
                    </div>
                    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Taxa de Economia</p>
                        <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                            {savingsRate.toFixed(1)}%
                        </p>
                    </div>
                </div>

                {/* Category Chart */}
                <div className="mb-6">
                    <h4 className="text-md font-semibold text-gray-900 dark:text-gray-100 mb-4">
                        Despesas por Categoria
                    </h4>
                    {chartData.length > 0 ? (
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" className="stroke-gray-300 dark:stroke-gray-700" />
                                <XAxis
                                    dataKey="category"
                                    className="text-gray-600 dark:text-gray-400"
                                    tick={{ fill: 'currentColor' }}
                                    angle={-45}
                                    textAnchor="end"
                                    height={80}
                                />
                                <YAxis
                                    className="text-gray-600 dark:text-gray-400"
                                    tick={{ fill: 'currentColor' }}
                                    tickFormatter={(value) => `R$ ${(value / 1000).toFixed(1)}k`}
                                />
                                <Tooltip
                                    formatter={(value) => formatCurrency(value)}
                                    contentStyle={{
                                        backgroundColor: 'var(--tooltip-bg)',
                                        border: '1px solid var(--tooltip-border)'
                                    }}
                                />
                                <Bar dataKey="value" fill="#ef4444" name="Despesas" />
                            </BarChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                            Nenhuma despesa registrada
                        </div>
                    )}
                </div>
            </Card>

            {/* Top Expenses */}
            <Card className="animate-slide-up">
                <h4 className="text-md font-semibold text-gray-900 dark:text-gray-100 mb-4">
                    Maiores Despesas do Mês
                </h4>
                {topExpenses.length > 0 ? (
                    <div className="space-y-3">
                        {topExpenses.map((expense, index) => (
                            <div
                                key={expense.id}
                                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="flex items-center justify-center w-8 h-8 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-full font-semibold">
                                        {index + 1}
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-900 dark:text-gray-100">
                                            {expense.description}
                                        </p>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            {getCategoryName(expense.category)}
                                        </p>
                                    </div>
                                </div>
                                <p className="text-lg font-semibold text-red-600 dark:text-red-400">
                                    {formatCurrency(expense.amount)}
                                </p>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                        Nenhuma despesa registrada
                    </div>
                )}
            </Card>
        </div>
    );
};

export default ReportsView;
