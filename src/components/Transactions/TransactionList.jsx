import React, { useState } from 'react';
import { Edit2, Trash2, Search, Filter, TrendingUp, TrendingDown } from 'lucide-react';
import Card from '../ui/Card';
import Input, { Select } from '../ui/Input';
import Button from '../ui/Button';
import { useFinance } from '../../context/FinanceContext';
import {
    filterTransactions,
    sortTransactionsByDate,
    formatCurrency,
    formatDate
} from '../../utils/calculations';
import { getCategoryName, CATEGORIES } from '../../utils/sampleData';
import TransactionForm from './TransactionForm';

const TransactionList = () => {
    const { transactions, deleteTransaction } = useFinance();
    const [filters, setFilters] = useState({
        search: '',
        type: '',
        category: '',
        startDate: '',
        endDate: '',
    });
    const [editingTransaction, setEditingTransaction] = useState(null);
    const [isFormOpen, setIsFormOpen] = useState(false);

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    const clearFilters = () => {
        setFilters({
            search: '',
            type: '',
            category: '',
            startDate: '',
            endDate: '',
        });
    };

    const handleEdit = (transaction) => {
        setEditingTransaction(transaction);
        setIsFormOpen(true);
    };

    const handleDelete = (id) => {
        if (window.confirm('Tem certeza que deseja excluir esta transação?')) {
            deleteTransaction(id);
        }
    };

    const handleCloseForm = () => {
        setIsFormOpen(false);
        setEditingTransaction(null);
    };

    const filteredTransactions = sortTransactionsByDate(
        filterTransactions(transactions, filters)
    );

    return (
        <>
            <Card className="animate-slide-up">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        Transações Recentes
                    </h3>
                    <Button
                        variant="primary"
                        size="sm"
                        onClick={() => setIsFormOpen(true)}
                    >
                        Nova Transação
                    </Button>
                </div>

                {/* Filters */}
                <div className="mb-6 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Input
                            name="search"
                            type="text"
                            placeholder="Buscar por descrição..."
                            value={filters.search}
                            onChange={handleFilterChange}
                            className="col-span-1 md:col-span-3"
                        />

                        <Select
                            name="type"
                            value={filters.type}
                            onChange={handleFilterChange}
                        >
                            <option value="">Todos os tipos</option>
                            <option value="income">Receitas</option>
                            <option value="expense">Despesas</option>
                        </Select>

                        <Select
                            name="category"
                            value={filters.category}
                            onChange={handleFilterChange}
                        >
                            <option value="">Todas as categorias</option>
                            {Object.entries(CATEGORIES).map(([key, cat]) => (
                                <option key={key} value={key}>
                                    {cat.name}
                                </option>
                            ))}
                        </Select>

                        <Button
                            variant="secondary"
                            size="sm"
                            onClick={clearFilters}
                        >
                            Limpar Filtros
                        </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                            label="Data inicial"
                            name="startDate"
                            type="date"
                            value={filters.startDate}
                            onChange={handleFilterChange}
                        />
                        <Input
                            label="Data final"
                            name="endDate"
                            type="date"
                            value={filters.endDate}
                            onChange={handleFilterChange}
                        />
                    </div>
                </div>

                {/* Transactions List */}
                <div className="space-y-3">
                    {filteredTransactions.length === 0 ? (
                        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                            Nenhuma transação encontrada
                        </div>
                    ) : (
                        filteredTransactions.map((transaction) => (
                            <div
                                key={transaction.id}
                                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                            >
                                <div className="flex items-center gap-4 flex-1">
                                    <div className={`p-2 rounded-full ${transaction.type === 'income'
                                            ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                                            : 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                                        }`}>
                                        {transaction.type === 'income' ? (
                                            <TrendingUp size={20} />
                                        ) : (
                                            <TrendingDown size={20} />
                                        )}
                                    </div>

                                    <div className="flex-1">
                                        <p className="font-medium text-gray-900 dark:text-gray-100">
                                            {transaction.description}
                                        </p>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">
                                            {getCategoryName(transaction.category)} • {formatDate(transaction.date)}
                                            {transaction.recurrence !== 'single' && (
                                                <span className="ml-2 text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded">
                                                    {transaction.recurrence === 'monthly' ? 'Mensal' : 'Anual'}
                                                </span>
                                            )}
                                        </p>
                                    </div>

                                    <div className="text-right">
                                        <p className={`font-semibold ${transaction.type === 'income'
                                                ? 'text-green-600 dark:text-green-400'
                                                : 'text-red-600 dark:text-red-400'
                                            }`}>
                                            {transaction.type === 'income' ? '+' : '-'} {formatCurrency(transaction.amount)}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex gap-2 ml-4">
                                    <button
                                        onClick={() => handleEdit(transaction)}
                                        className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded transition-colors"
                                    >
                                        <Edit2 size={18} />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(transaction.id)}
                                        className="p-2 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 rounded transition-colors"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {filteredTransactions.length > 0 && (
                    <div className="mt-4 text-sm text-gray-600 dark:text-gray-400 text-center">
                        Mostrando {filteredTransactions.length} transação(ões)
                    </div>
                )}
            </Card>

            <TransactionForm
                isOpen={isFormOpen}
                onClose={handleCloseForm}
                editingTransaction={editingTransaction}
            />
        </>
    );
};

export default TransactionList;
