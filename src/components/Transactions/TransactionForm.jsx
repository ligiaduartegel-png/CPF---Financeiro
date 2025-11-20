import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import Modal from '../ui/Modal';
import Input, { Select } from '../ui/Input';
import Button from '../ui/Button';
import { useFinance } from '../../context/FinanceContext';
import { CATEGORIES } from '../../utils/sampleData';

const TransactionForm = ({ isOpen, onClose, editingTransaction = null }) => {
    const { addTransaction, updateTransaction, accounts, creditCards } = useFinance();

    const [formData, setFormData] = useState(editingTransaction || {
        description: '',
        amount: '',
        category: '',
        type: 'expense',
        date: new Date().toISOString().split('T')[0],
        recurrence: 'single',
        payment_method: 'debit', // 'debit' or 'credit'
        account_id: '',
        card_id: ''
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => {
            const newData = { ...prev, [name]: value };

            // Reset related fields when type changes
            if (name === 'type') {
                newData.payment_method = 'debit';
                newData.card_id = '';
                newData.account_id = '';
            }

            // Reset specific IDs when payment method changes
            if (name === 'payment_method') {
                if (value === 'credit') {
                    newData.account_id = '';
                } else {
                    newData.card_id = '';
                }
            }

            return newData;
        });

        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.description.trim()) {
            newErrors.description = 'Descrição é obrigatória';
        }

        if (!formData.amount || parseFloat(formData.amount) <= 0) {
            newErrors.amount = 'Valor deve ser maior que zero';
        }

        if (!formData.category) {
            newErrors.category = 'Selecione uma categoria';
        }

        if (!formData.date) {
            newErrors.date = 'Data é obrigatória';
        }

        // Validate Account/Card selection
        if (formData.type === 'income' && !formData.account_id) {
            newErrors.account_id = 'Selecione a conta de destino';
        }

        if (formData.type === 'expense') {
            if (formData.payment_method === 'debit' && !formData.account_id) {
                newErrors.account_id = 'Selecione a conta de saída';
            }
            if (formData.payment_method === 'credit' && !formData.card_id) {
                newErrors.card_id = 'Selecione o cartão de crédito';
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validate()) return;

        const transactionData = {
            ...formData,
            amount: parseFloat(formData.amount),
        };

        // Clean up unused fields based on type/method
        if (transactionData.type === 'income') {
            delete transactionData.card_id;
            delete transactionData.payment_method;
        } else if (transactionData.payment_method === 'debit') {
            delete transactionData.card_id;
        } else {
            delete transactionData.account_id;
        }

        if (editingTransaction) {
            updateTransaction(editingTransaction.id, transactionData);
        } else {
            addTransaction(transactionData);
        }

        handleClose();
    };

    const handleClose = () => {
        setFormData({
            description: '',
            amount: '',
            category: '',
            type: 'expense',
            date: new Date().toISOString().split('T')[0],
            recurrence: 'single',
            payment_method: 'debit',
            account_id: '',
            card_id: ''
        });
        setErrors({});
        onClose();
    };

    // Filter categories by type
    const availableCategories = Object.entries(CATEGORIES).filter(
        ([_, cat]) => cat.type === formData.type
    );

    return (
        <Modal isOpen={isOpen} onClose={handleClose} title={editingTransaction ? 'Editar Transação' : 'Nova Transação'}>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Select
                        label="Tipo"
                        name="type"
                        value={formData.type}
                        onChange={handleChange}
                        error={errors.type}
                    >
                        <option value="expense">Despesa</option>
                        <option value="income">Receita</option>
                    </Select>

                    <Select
                        label="Categoria"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        error={errors.category}
                    >
                        <option value="">Selecione...</option>
                        {availableCategories.map(([key, cat]) => (
                            <option key={key} value={key}>
                                {cat.name}
                            </option>
                        ))}
                    </Select>
                </div>

                {/* Payment Method Selection */}
                {formData.type === 'expense' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Select
                            label="Método de Pagamento"
                            name="payment_method"
                            value={formData.payment_method}
                            onChange={handleChange}
                        >
                            <option value="debit">Débito / Dinheiro</option>
                            <option value="credit">Crédito</option>
                        </Select>

                        {formData.payment_method === 'debit' ? (
                            <Select
                                label="Conta de Saída"
                                name="account_id"
                                value={formData.account_id}
                                onChange={handleChange}
                                error={errors.account_id}
                            >
                                <option value="">Selecione a conta...</option>
                                {accounts.map(acc => (
                                    <option key={acc.id} value={acc.id}>{acc.name} (R$ {acc.balance})</option>
                                ))}
                            </Select>
                        ) : (
                            <Select
                                label="Cartão de Crédito"
                                name="card_id"
                                value={formData.card_id}
                                onChange={handleChange}
                                error={errors.card_id}
                            >
                                <option value="">Selecione o cartão...</option>
                                {creditCards.map(card => (
                                    <option key={card.id} value={card.id}>{card.name}</option>
                                ))}
                            </Select>
                        )}
                    </div>
                )}

                {formData.type === 'income' && (
                    <Select
                        label="Conta de Destino"
                        name="account_id"
                        value={formData.account_id}
                        onChange={handleChange}
                        error={errors.account_id}
                    >
                        <option value="">Selecione a conta...</option>
                        {accounts.map(acc => (
                            <option key={acc.id} value={acc.id}>{acc.name}</option>
                        ))}
                    </Select>
                )}

                <Input
                    label="Descrição"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    error={errors.description}
                    placeholder="Ex: Supermercado, Salário, etc."
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="Valor (R$)"
                        name="amount"
                        type="number"
                        step="0.01"
                        min="0"
                        value={formData.amount}
                        onChange={handleChange}
                        error={errors.amount}
                        placeholder="0.00"
                    />

                    <Input
                        label="Data"
                        name="date"
                        type="date"
                        value={formData.date}
                        onChange={handleChange}
                        error={errors.date}
                    />
                </div>

                <Select
                    label="Recorrência"
                    name="recurrence"
                    value={formData.recurrence}
                    onChange={handleChange}
                >
                    <option value="single">Única</option>
                    <option value="monthly">Mensal</option>
                    <option value="annual">Anual</option>
                </Select>

                <div className="flex gap-3 pt-4">
                    <Button type="submit" variant="primary" className="flex-1">
                        {editingTransaction ? 'Atualizar' : 'Adicionar'}
                    </Button>
                    <Button type="button" variant="secondary" onClick={handleClose}>
                        Cancelar
                    </Button>
                </div>
            </form>
        </Modal>
    );
};

export default TransactionForm;
