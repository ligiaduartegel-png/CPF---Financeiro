import React, { useState } from 'react';
import { Target, Plus, Edit2, Trash2 } from 'lucide-react';
import Card from '../ui/Card';
import Modal from '../ui/Modal';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { useFinance } from '../../context/FinanceContext';
import {
    calculateGoalProgress,
    calculateMonthlyGoalAmount,
    formatCurrency
} from '../../utils/calculations';

const GoalManager = () => {
    const { goals, addGoal, updateGoal, deleteGoal } = useFinance();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingGoal, setEditingGoal] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        targetAmount: '',
        currentAmount: '',
        deadline: '',
        color: '#3b82f6',
    });

    const handleOpenModal = (goal = null) => {
        if (goal) {
            setEditingGoal(goal);
            setFormData({
                name: goal.name,
                targetAmount: goal.targetAmount,
                currentAmount: goal.currentAmount,
                deadline: goal.deadline.split('T')[0],
                color: goal.color || '#3b82f6',
            });
        } else {
            setEditingGoal(null);
            setFormData({
                name: '',
                targetAmount: '',
                currentAmount: '',
                deadline: '',
                color: '#3b82f6',
            });
        }
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingGoal(null);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const goalData = {
            name: formData.name,
            targetAmount: parseFloat(formData.targetAmount),
            currentAmount: parseFloat(formData.currentAmount) || 0,
            deadline: new Date(formData.deadline).toISOString(),
            color: formData.color,
        };

        if (editingGoal) {
            updateGoal(editingGoal.id, goalData);
        } else {
            addGoal(goalData);
        }

        handleCloseModal();
    };

    const handleDelete = (id) => {
        if (window.confirm('Tem certeza que deseja excluir esta meta?')) {
            deleteGoal(id);
        }
    };

    const handleAddAmount = (goalId, amount) => {
        const goal = goals.find(g => g.id === goalId);
        if (goal) {
            const newAmount = prompt('Quanto deseja adicionar à meta?', '0');
            if (newAmount && !isNaN(parseFloat(newAmount))) {
                updateGoal(goalId, {
                    currentAmount: goal.currentAmount + parseFloat(newAmount)
                });
            }
        }
    };

    return (
        <>
            <Card className="animate-slide-up">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        Metas Financeiras
                    </h3>
                    <Button
                        variant="primary"
                        size="sm"
                        onClick={() => handleOpenModal()}
                    >
                        <Plus size={16} className="mr-1" />
                        Nova Meta
                    </Button>
                </div>

                <div className="space-y-4">
                    {goals.length === 0 ? (
                        <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                            Nenhuma meta definida
                        </div>
                    ) : (
                        goals.map((goal) => {
                            const progress = calculateGoalProgress(goal.currentAmount, goal.targetAmount);
                            const monthlyAmount = calculateMonthlyGoalAmount(
                                goal.currentAmount,
                                goal.targetAmount,
                                goal.deadline
                            );
                            const deadlineDate = new Date(goal.deadline);
                            const isOverdue = deadlineDate < new Date() && progress < 100;

                            return (
                                <div
                                    key={goal.id}
                                    className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg"
                                >
                                    <div className="flex items-start justify-between mb-3">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className="p-2 rounded-full"
                                                style={{ backgroundColor: `${goal.color}20`, color: goal.color }}
                                            >
                                                <Target size={20} />
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-gray-900 dark:text-gray-100">
                                                    {goal.name}
                                                </h4>
                                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                                    Prazo: {new Date(goal.deadline).toLocaleDateString('pt-BR')}
                                                    {isOverdue && (
                                                        <span className="ml-2 text-red-600 dark:text-red-400 font-medium">
                                                            (Vencido)
                                                        </span>
                                                    )}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleOpenModal(goal)}
                                                className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded transition-colors"
                                            >
                                                <Edit2 size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(goal.id)}
                                                className="p-2 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 rounded transition-colors"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Progress bar */}
                                    <div className="mb-3">
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="text-gray-600 dark:text-gray-400">
                                                {formatCurrency(goal.currentAmount)} de {formatCurrency(goal.targetAmount)}
                                            </span>
                                            <span className="font-semibold text-gray-900 dark:text-gray-100">
                                                {progress.toFixed(1)}%
                                            </span>
                                        </div>
                                        <div className="relative w-full h-3 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                                            <div
                                                className="h-full transition-all duration-500"
                                                style={{
                                                    width: `${Math.min(progress, 100)}%`,
                                                    backgroundColor: goal.color
                                                }}
                                            />
                                        </div>
                                    </div>

                                    {/* Monthly suggestion */}
                                    {progress < 100 && !isOverdue && (
                                        <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                                            <p className="text-sm text-gray-700 dark:text-gray-300">
                                                Economize <span className="font-semibold">{formatCurrency(monthlyAmount)}/mês</span> para atingir a meta
                                            </p>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => handleAddAmount(goal.id)}
                                            >
                                                Adicionar Valor
                                            </Button>
                                        </div>
                                    )}

                                    {progress >= 100 && (
                                        <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                                            <p className="text-sm font-semibold text-green-700 dark:text-green-300">
                                                🎉 Meta alcançada! Parabéns!
                                            </p>
                                        </div>
                                    )}
                                </div>
                            );
                        })
                    )}
                </div>
            </Card>

            {/* Goal Form Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title={editingGoal ? 'Editar Meta' : 'Nova Meta'}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Nome da Meta"
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="Ex: Viagem para Europa"
                        required
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                            label="Valor Alvo (R$)"
                            type="number"
                            step="0.01"
                            min="0"
                            value={formData.targetAmount}
                            onChange={(e) => setFormData(prev => ({ ...prev, targetAmount: e.target.value }))}
                            required
                        />

                        <Input
                            label="Valor Atual (R$)"
                            type="number"
                            step="0.01"
                            min="0"
                            value={formData.currentAmount}
                            onChange={(e) => setFormData(prev => ({ ...prev, currentAmount: e.target.value }))}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                            label="Prazo"
                            type="date"
                            value={formData.deadline}
                            onChange={(e) => setFormData(prev => ({ ...prev, deadline: e.target.value }))}
                            required
                        />

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Cor
                            </label>
                            <input
                                type="color"
                                value={formData.color}
                                onChange={(e) => setFormData(prev => ({ ...prev, color: e.target.value }))}
                                className="w-full h-10 rounded-lg cursor-pointer"
                            />
                        </div>
                    </div>

                    <div className="flex gap-3 pt-4">
                        <Button type="submit" variant="primary" className="flex-1">
                            {editingGoal ? 'Atualizar' : 'Criar Meta'}
                        </Button>
                        <Button type="button" variant="secondary" onClick={handleCloseModal}>
                            Cancelar
                        </Button>
                    </div>
                </form>
            </Modal>
        </>
    );
};

export default GoalManager;
