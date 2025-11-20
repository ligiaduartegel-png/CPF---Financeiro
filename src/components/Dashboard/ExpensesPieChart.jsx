import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import Card from '../ui/Card';
import { useFinance } from '../../context/FinanceContext';
import { groupByCategory, getCurrentMonthTransactions, formatCurrency } from '../../utils/calculations';
import { getCategoryName } from '../../utils/sampleData';

const COLORS = ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6', '#ec4899', '#6366f1'];

const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
        return (
            <div className="glass-card p-4 rounded-xl border border-white/20 !bg-gray-900/90 backdrop-blur-xl shadow-xl">
                <p className="text-gray-300 text-sm mb-1">{payload[0].name}</p>
                <p className="text-white font-bold text-lg">
                    {formatCurrency(payload[0].value)}
                </p>
            </div>
        );
    }
    return null;
};

const ExpensesPieChart = () => {
    const { transactions } = useFinance();
    const currentMonthTransactions = getCurrentMonthTransactions(transactions);
    const expensesByCategory = groupByCategory(currentMonthTransactions, 'expense');

    const data = Object.values(expensesByCategory).map(cat => ({
        name: getCategoryName(cat.category),
        value: cat.total,
    })).sort((a, b) => b.value - a.value);

    if (data.length === 0) {
        return (
            <Card className="h-[400px]" gradient>
                <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-gray-900 dark:text-white">
                    <span className="w-1 h-6 rounded-full bg-gradient-to-b from-red-500 to-orange-600"></span>
                    Despesas por Categoria
                </h3>
                <div className="flex items-center justify-center h-[300px] text-gray-500 dark:text-gray-400">
                    Nenhuma despesa registrada este mês
                </div>
            </Card>
        );
    }

    return (
        <Card className="h-[400px]" gradient>
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-gray-900 dark:text-white">
                <span className="w-1 h-6 rounded-full bg-gradient-to-b from-red-500 to-orange-600"></span>
                Despesas por Categoria
            </h3>
            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={100}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {data.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={COLORS[index % COLORS.length]}
                                    stroke="rgba(255,255,255,0.1)"
                                    strokeWidth={2}
                                />
                            ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                        <Legend
                            verticalAlign="bottom"
                            height={36}
                            formatter={(value) => <span className="text-gray-600 dark:text-gray-400 ml-1">{value}</span>}
                        />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
};

export default ExpensesPieChart;
