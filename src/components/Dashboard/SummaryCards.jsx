import React from 'react';
import { TrendingUp, TrendingDown, Wallet, PiggyBank } from 'lucide-react';
import Card from '../ui/Card';
import { useFinance } from '../../context/FinanceContext';
import {
    calculateTotal,
    getCurrentMonthTransactions,
    formatCurrency
} from '../../utils/calculations';

const SummaryCards = () => {
    const { transactions } = useFinance();
    const currentMonthTransactions = getCurrentMonthTransactions(transactions);

    const totalIncome = calculateTotal(currentMonthTransactions, 'income');
    const totalExpenses = calculateTotal(currentMonthTransactions, 'expense');
    const balance = totalIncome - totalExpenses;
    const savings = balance;

    const cards = [
        {
            title: 'Saldo Total',
            value: formatCurrency(balance),
            icon: Wallet,
            color: balance >= 0 ? 'text-blue-600 bg-blue-100 dark:bg-blue-900/30' : 'text-red-600 bg-red-100 dark:bg-red-900/30',
            bgColor: balance >= 0 ? 'bg-blue-50 dark:bg-blue-900/10' : 'bg-red-50 dark:bg-red-900/10',
        },
        {
            title: 'Receitas do Mês',
            value: formatCurrency(totalIncome),
            icon: TrendingUp,
            color: 'text-green-600 bg-green-100 dark:bg-green-900/30',
            bgColor: 'bg-green-50 dark:bg-green-900/10',
        },
        {
            title: 'Despesas do Mês',
            value: formatCurrency(totalExpenses),
            icon: TrendingDown,
            color: 'text-red-600 bg-red-100 dark:bg-red-900/30',
            bgColor: 'bg-red-50 dark:bg-red-900/10',
        },
        {
            title: 'Economia Mensal',
            value: formatCurrency(savings),
            icon: PiggyBank,
            color: savings >= 0 ? 'text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30' : 'text-orange-600 bg-orange-100 dark:bg-orange-900/30',
            bgColor: savings >= 0 ? 'bg-emerald-50 dark:bg-emerald-900/10' : 'bg-orange-50 dark:bg-orange-900/10',
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cards.map((card, index) => (
                <Card key={index} className={`${card.bgColor} animate-slide-up`} style={{ animationDelay: `${index * 0.1}s` }}>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                {card.title}
                            </p>
                            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-2">
                                {card.value}
                            </p>
                        </div>
                        <div className={`p-3 rounded-full ${card.color}`}>
                            <card.icon size={24} />
                        </div>
                    </div>
                </Card>
            ))}
        </div>
    );
};

export default SummaryCards;
