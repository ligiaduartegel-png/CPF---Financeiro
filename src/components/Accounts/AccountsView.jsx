import React, { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import AccountCard from './AccountCard';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import Input from '../ui/Input';
import { Plus } from 'lucide-react';

const AccountsView = () => {
    const { accounts, addAccount } = useFinance();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newAccount, setNewAccount] = useState({
        name: '',
        type: 'checking',
        balance: '',
        color: '#3b82f6'
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await addAccount({
                ...newAccount,
                balance: Number(newAccount.balance)
            });
            setIsModalOpen(false);
            setNewAccount({ name: '', type: 'checking', balance: '', color: '#3b82f6' });
        } catch (error) {
            console.error('Error adding account:', error);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Minhas Contas</h2>
                <Button onClick={() => setIsModalOpen(true)} icon={Plus}>
                    Nova Conta
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {accounts.map(account => (
                    <AccountCard key={account.id} account={account} />
                ))}
                {accounts.length === 0 && (
                    <div className="col-span-full text-center py-12 text-gray-500 dark:text-gray-400">
                        Nenhuma conta cadastrada. Adicione sua primeira conta!
                    </div>
                )}
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Nova Conta Bancária"
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Nome da Conta"
                        placeholder="Ex: Nubank, Itaú"
                        value={newAccount.name}
                        onChange={e => setNewAccount({ ...newAccount, name: e.target.value })}
                        required
                    />
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Tipo de Conta
                        </label>
                        <select
                            className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                            value={newAccount.type}
                            onChange={e => setNewAccount({ ...newAccount, type: e.target.value })}
                        >
                            <option value="checking">Conta Corrente</option>
                            <option value="savings">Poupança</option>
                            <option value="investment">Investimento</option>
                            <option value="cash">Dinheiro Físico</option>
                        </select>
                    </div>
                    <Input
                        label="Saldo Inicial"
                        type="number"
                        placeholder="0.00"
                        value={newAccount.balance}
                        onChange={e => setNewAccount({ ...newAccount, balance: e.target.value })}
                        required
                    />
                    <Button type="submit" className="w-full">
                        Salvar Conta
                    </Button>
                </form>
            </Modal>
        </div>
    );
};

export default AccountsView;
