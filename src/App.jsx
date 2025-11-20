import React, { useState } from 'react';
import { useFinance } from './context/FinanceContext';
import { useAuth } from './context/AuthContext';
import SummaryCards from './components/Dashboard/SummaryCards';
import BalanceChart from './components/Dashboard/BalanceChart';
import ExpensesPieChart from './components/Dashboard/ExpensesPieChart';
import FinancialHealth from './components/Dashboard/FinancialHealth';
import TransactionList from './components/Transactions/TransactionList';
import BudgetManager from './components/Budget/BudgetManager';
import GoalManager from './components/Goals/GoalManager';
import ReportsView from './components/Reports/ReportsView';
import AccountsView from './components/Accounts/AccountsView';
import CardsView from './components/Cards/CardsView';
import AuthPage from './components/Auth/AuthPage';
import { LayoutDashboard, List, PieChart, Target, BarChart3, Moon, Sun, LogOut, Wallet, CreditCard, Download } from 'lucide-react';
import { downloadCSV } from './utils/calculations';

const App = () => {
    const { user, signOut } = useAuth();
    const { transactions, accounts, creditCards, darkMode, toggleDarkMode } = useFinance();
    const [activeTab, setActiveTab] = useState('dashboard');

    if (!user) {
        return <AuthPage />;
    }

    // Calculate quick stats
    const totalBalance = accounts.reduce((sum, acc) => sum + Number(acc.balance || 0), 0);
    const totalCreditUsed = creditCards.reduce((sum, card) => sum + Number(card.current_bill || 0), 0);
    const monthTransactions = transactions.filter(t => {
        const date = new Date(t.date);
        const now = new Date();
        return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
    }).length;

    const renderContent = () => {
        switch (activeTab) {
            case 'dashboard':
                return (
                    <div className="space-y-6 animate-fade-in">
                        <SummaryCards />
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                            <div className="lg:col-span-2">
                                <BalanceChart />
                            </div>
                            <div>
                                <ExpensesPieChart />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <FinancialHealth />
                            <div className="glass-card p-6 rounded-2xl">
                                <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">Acesso Rápido</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <button
                                        onClick={() => setActiveTab('transactions')}
                                        className="p-4 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-500/20 transition-colors flex flex-col items-center gap-2"
                                    >
                                        <List size={24} />
                                        <span className="font-medium">Transações</span>
                                    </button>
                                    <button
                                        onClick={() => setActiveTab('goals')}
                                        className="p-4 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 hover:bg-purple-500/20 transition-colors flex flex-col items-center gap-2"
                                    >
                                        <Target size={24} />
                                        <span className="font-medium">Metas</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case 'transactions': return <TransactionList />;
            case 'accounts': return <AccountsView />;
            case 'cards': return <CardsView />;
            case 'budgets': return <BudgetManager />;
            case 'goals': return <GoalManager />;
            case 'reports': return <ReportsView />;
            default: return <SummaryCards />;
        }
    };

    const NavItem = ({ id, icon: Icon, label, badge }) => (
        <button
            onClick={() => setActiveTab(id)}
            className={`
                flex items-center justify-between gap-3 px-4 py-3 rounded-xl transition-all duration-300 w-full group
                ${activeTab === id
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/30 scale-[1.02]'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 hover:scale-[1.01]'}
            `}
        >
            <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg transition-colors ${activeTab === id
                    ? 'bg-white/20'
                    : 'bg-gray-100 dark:bg-white/5 group-hover:bg-gray-200 dark:group-hover:bg-white/10'
                    }`}>
                    <Icon size={18} />
                </div>
                <span className="font-medium">{label}</span>
            </div>
            {badge && (
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${activeTab === id
                    ? 'bg-white/20 text-white'
                    : 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
                    }`}>
                    {badge}
                </span>
            )}
        </button>
    );

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-[#0f172a] transition-colors duration-300">
            {/* Enhanced Sidebar */}
            <aside className="fixed left-0 top-0 h-screen w-72 glass-card border-r border-gray-200/50 dark:border-gray-800/50 hidden lg:flex flex-col z-30">
                {/* Header */}
                <div className="p-6 border-b border-gray-200/50 dark:border-gray-800/50">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl shadow-lg">
                            <Wallet className="text-white" size={24} />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                                Financeiro Pro
                            </h1>
                            <p className="text-xs text-gray-500 dark:text-gray-400">Controle Total</p>
                        </div>
                    </div>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-2 gap-2">
                        <div className="bg-gradient-to-br from-emerald-500/10 to-emerald-600/10 p-3 rounded-xl border border-emerald-500/20">
                            <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mb-1">Saldo Total</p>
                            <p className="text-sm font-bold text-gray-900 dark:text-white">
                                R$ {totalBalance.toFixed(2)}
                            </p>
                        </div>
                        <div className="bg-gradient-to-br from-orange-500/10 to-orange-600/10 p-3 rounded-xl border border-orange-500/20">
                            <p className="text-xs text-orange-600 dark:text-orange-400 font-medium mb-1">Crédito</p>
                            <p className="text-sm font-bold text-gray-900 dark:text-white">
                                R$ {totalCreditUsed.toFixed(2)}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto custom-scrollbar">
                    <div className="mb-4">
                        <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider px-4 mb-2">
                            Principal
                        </p>
                        <NavItem id="dashboard" icon={LayoutDashboard} label="Dashboard" />
                        <NavItem id="transactions" icon={List} label="Transações" badge={monthTransactions} />
                    </div>

                    <div className="mb-4">
                        <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider px-4 mb-2">
                            Patrimônio
                        </p>
                        <NavItem id="accounts" icon={Wallet} label="Contas" badge={accounts.length} />
                        <NavItem id="cards" icon={CreditCard} label="Cartões" badge={creditCards.length} />
                    </div>

                    <div>
                        <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider px-4 mb-2">
                            Planejamento
                        </p>
                        <NavItem id="budgets" icon={PieChart} label="Orçamentos" />
                        <NavItem id="goals" icon={Target} label="Metas" />
                        <NavItem id="reports" icon={BarChart3} label="Relatórios" />
                    </div>
                </nav>

                {/* Footer */}
                <div className="p-4 border-t border-gray-200/50 dark:border-gray-800/50 space-y-3">
                    <div className="flex items-center justify-between px-3">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white text-sm font-bold">
                                {user.email?.charAt(0).toUpperCase()}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-xs text-gray-500 dark:text-gray-400">Logado como</p>
                                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                                    {user.email?.split('@')[0]}
                                </p>
                            </div>
                        </div>
                        <button
                            onClick={toggleDarkMode}
                            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
                        >
                            {darkMode ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} className="text-gray-600" />}
                        </button>
                    </div>
                    <button
                        onClick={signOut}
                        className="flex items-center justify-center gap-2 px-4 py-2.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-xl w-full transition-all font-medium"
                    >
                        <LogOut size={18} />
                        <span>Sair da Conta</span>
                    </button>
                </div>
            </aside>

            {/* Mobile Header */}
            <header className="lg:hidden fixed top-0 left-0 right-0 h-16 glass-card z-30 px-4 flex items-center justify-between border-b border-gray-200/50 dark:border-gray-800/50">
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">Financeiro</h1>
                <div className="flex items-center gap-2">
                    <button onClick={toggleDarkMode} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5">
                        {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-gray-600" />}
                    </button>
                    <button onClick={signOut} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5 text-red-500">
                        <LogOut size={20} />
                    </button>
                </div>
            </header>

            {/* Mobile Bottom Nav */}
            <nav className="lg:hidden fixed bottom-0 left-0 right-0 h-16 glass-card z-30 border-t border-gray-200/50 dark:border-gray-800/50 flex items-center justify-around px-2">
                <button onClick={() => setActiveTab('dashboard')} className={`p-2 rounded-xl ${activeTab === 'dashboard' ? 'text-blue-600' : 'text-gray-400'}`}>
                    <LayoutDashboard size={24} />
                </button>
                <button onClick={() => setActiveTab('transactions')} className={`p-2 rounded-xl ${activeTab === 'transactions' ? 'text-blue-600' : 'text-gray-400'}`}>
                    <List size={24} />
                </button>
                <button onClick={() => setActiveTab('accounts')} className={`p-2 rounded-xl ${activeTab === 'accounts' ? 'text-blue-600' : 'text-gray-400'}`}>
                    <Wallet size={24} />
                </button>
                <button onClick={() => setActiveTab('cards')} className={`p-2 rounded-xl ${activeTab === 'cards' ? 'text-blue-600' : 'text-gray-400'}`}>
                    <CreditCard size={24} />
                </button>
            </nav>

            {/* Main Content */}
            <main className="lg:pl-72 min-h-screen pt-20 lg:pt-0">
                <div className="max-w-7xl mx-auto p-4 lg:p-8 pb-24 lg:pb-8">
                    {/* Desktop Header */}
                    <div className="hidden lg:flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                                {activeTab === 'dashboard' && 'Visão Geral'}
                                {activeTab === 'transactions' && 'Transações'}
                                {activeTab === 'accounts' && 'Minhas Contas'}
                                {activeTab === 'cards' && 'Meus Cartões'}
                                {activeTab === 'budgets' && 'Orçamentos'}
                                {activeTab === 'goals' && 'Metas Financeiras'}
                                {activeTab === 'reports' && 'Relatórios Detalhados'}
                            </h2>
                            <p className="text-gray-500 dark:text-gray-400">
                                {new Date().toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => downloadCSV(transactions)}
                                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/10 transition-colors"
                            >
                                <Download size={18} />
                                <span>Exportar CSV</span>
                            </button>
                            <button
                                onClick={toggleDarkMode}
                                className="p-2 rounded-xl bg-gray-100 dark:bg-white/5 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-white/10 transition-colors"
                            >
                                {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} />}
                            </button>
                        </div>
                    </div>

                    {renderContent()}
                </div>
            </main>
        </div>
    );
};

export default App;
