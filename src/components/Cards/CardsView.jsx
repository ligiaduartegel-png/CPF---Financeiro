import React, { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import CreditCard from './CreditCard';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import Input from '../ui/Input';
import { Plus } from 'lucide-react';

const CardsView = () => {
    const { creditCards, addCreditCard } = useFinance();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newCard, setNewCard] = useState({
        name: '',
        limit_amount: '',
        closing_day: '',
        due_day: '',
        color: '#8b5cf6'
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await addCreditCard({
                ...newCard,
                limit_amount: Number(newCard.limit_amount),
                closing_day: Number(newCard.closing_day),
                due_day: Number(newCard.due_day)
            });
            setIsModalOpen(false);
            setNewCard({ name: '', limit_amount: '', closing_day: '', due_day: '', color: '#8b5cf6' });
        } catch (error) {
            console.error('Error adding card:', error);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Meus Cartões</h2>
                <Button onClick={() => setIsModalOpen(true)} icon={Plus}>
                    Novo Cartão
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {creditCards.map(card => (
                    <CreditCard key={card.id} card={card} />
                ))}
                {creditCards.length === 0 && (
                    <div className="col-span-full text-center py-12 text-gray-500 dark:text-gray-400">
                        Nenhum cartão cadastrado. Adicione seu primeiro cartão de crédito!
                    </div>
                )}
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Novo Cartão de Crédito"
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Nome do Cartão"
                        placeholder="Ex: Nubank Platinum"
                        value={newCard.name}
                        onChange={e => setNewCard({ ...newCard, name: e.target.value })}
                        required
                    />
                    <Input
                        label="Limite Total"
                        type="number"
                        placeholder="0.00"
                        value={newCard.limit_amount}
                        onChange={e => setNewCard({ ...newCard, limit_amount: e.target.value })}
                        required
                    />
                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="Dia Fechamento"
                            type="number"
                            min="1"
                            max="31"
                            placeholder="Ex: 15"
                            value={newCard.closing_day}
                            onChange={e => setNewCard({ ...newCard, closing_day: e.target.value })}
                            required
                        />
                        <Input
                            label="Dia Vencimento"
                            type="number"
                            min="1"
                            max="31"
                            placeholder="Ex: 22"
                            value={newCard.due_day}
                            onChange={e => setNewCard({ ...newCard, due_day: e.target.value })}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Cor do Cartão
                        </label>
                        <input
                            type="color"
                            className="w-full h-10 rounded-lg cursor-pointer"
                            value={newCard.color}
                            onChange={e => setNewCard({ ...newCard, color: e.target.value })}
                        />
                    </div>
                    <Button type="submit" className="w-full">
                        Salvar Cartão
                    </Button>
                </form>
            </Modal>
        </div>
    );
};

export default CardsView;
