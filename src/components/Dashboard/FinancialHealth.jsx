import React from 'react';
import Card from '../ui/Card';
import { useFinance } from '../../context/FinanceContext';
import {
    calculateTotal,
    getCurrentMonthTransactions,
    calculateSavingsRate,
    getFinancialHealth
} from '../../utils/calculations';

const FinancialHealth = () => {
    const { transactions } = useFinance();
    const currentMonthTransactions = getCurrentMonthTransactions(transactions);

    const totalIncome = calculateTotal(currentMonthTransactions, 'income');
    const totalExpenses = calculateTotal(currentMonthTransactions, 'expense');
    const savingsRate = calculateSavingsRate(totalIncome, totalExpenses);
    const health = getFinancialHealth(savingsRate);

    const getColorClasses = () => {
        switch (health.status) {
            case 'excellent':
                return 'bg-green-500';
            case 'good':
                return 'bg-blue-500';
            case 'fair':
                return 'bg-yellow-500';
            case 'poor':
                return 'bg-orange-500';
            case 'critical':
                return 'bg-red-500';
            default:
                return 'bg-gray-500';
        }
    };

    return (
        <Card className="animate-slide-up">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                Saúde Financeira
            </h3>

            <div className="flex flex-col items-center justify-center py-6">
                <div className="relative w-32 h-32 mb-4">
                    <svg className="w-full h-full transform -rotate-90">
                        <circle
                            cx="64"
                            cy="64"
                            r="56"
                            stroke="currentColor"
                            strokeWidth="8"
                            fill="none"
                            className="text-gray-200 dark:text-gray-700"
                        />
                        <circle
                            cx="64"
                            cy="64"
                            r="56"
                            stroke="currentColor"
                            strokeWidth="8"
                            fill="none"
                            strokeDasharray={`${2 * Math.PI * 56}`}
                            strokeDashoffset={`${2 * Math.PI * 56 * (1 - Math.min(savingsRate, 100) / 100)}`}
                            className={getColorClasses()}
                            strokeLinecap="round"
                        />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                            {savingsRate.toFixed(0)}%
                        </span>
                    </div>
                </div>

                <div className="text-center">
                    <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        {health.label}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        Taxa de economia mensal
                    </p>
                </div>

                <div className="mt-6 w-full space-y-2 text-sm">
                    <div className="flex justify-between items-center">
                        <span className="text-gray-600 dark:text-gray-400">Meta ideal:</span>
                        <span className="font-semibold text-gray-900 dark:text-gray-100">≥ 20%</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-gray-600 dark:text-gray-400">Sua taxa:</span>
                        <span className={`font-semibold ${savingsRate >= 20 ? 'text-green-600 dark:text-green-400' : 'text-orange-600 dark:text-orange-400'}`}>
                            {savingsRate.toFixed(1)}%
                        </span>
                    </div>
                </div>
            </div>
        </Card>
    );
};

export default FinancialHealth;
