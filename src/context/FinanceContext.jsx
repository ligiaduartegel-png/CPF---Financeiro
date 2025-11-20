import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './AuthContext';

const FinanceContext = createContext();

export const useFinance = () => {
    const context = useContext(FinanceContext);
    if (!context) {
        throw new Error('useFinance must be used within a FinanceProvider');
    }
    return context;
};

export const FinanceProvider = ({ children }) => {
    const { user } = useAuth();
    const [transactions, setTransactions] = useState([]);
    const [budgets, setBudgets] = useState([]);
    const [goals, setGoals] = useState([]);
    const [accounts, setAccounts] = useState([]);
    const [creditCards, setCreditCards] = useState([]);
    const [loading, setLoading] = useState(true);

    const [darkMode, setDarkMode] = useState(() => {
        const saved = localStorage.getItem('finance_darkMode');
        return saved ? JSON.parse(saved) : true;
    });

    // Theme management
    useEffect(() => {
        localStorage.setItem('finance_darkMode', JSON.stringify(darkMode));
        if (darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [darkMode]);

    // Fetch data from Supabase
    useEffect(() => {
        if (user) {
            fetchData();
        } else {
            setTransactions([]);
            setBudgets([]);
            setGoals([]);
            setAccounts([]);
            setCreditCards([]);
            setLoading(false);
        }
    }, [user]);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [transRes, budgetsRes, goalsRes, accountsRes, cardsRes] = await Promise.all([
                supabase.from('transactions').select('*').order('date', { ascending: false }),
                supabase.from('budgets').select('*'),
                supabase.from('goals').select('*'),
                supabase.from('accounts').select('*'),
                supabase.from('credit_cards').select('*')
            ]);

            if (transRes.error) throw transRes.error;
            if (budgetsRes.error) throw budgetsRes.error;
            if (goalsRes.error) throw goalsRes.error;
            if (accountsRes.error) throw accountsRes.error;
            if (cardsRes.error) throw cardsRes.error;

            setTransactions(transRes.data || []);
            setBudgets(budgetsRes.data || []);
            setGoals(goalsRes.data || []);
            setAccounts(accountsRes.data || []);
            setCreditCards(cardsRes.data || []);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    // Account management
    const addAccount = async (account) => {
        try {
            const { data, error } = await supabase
                .from('accounts')
                .insert([{ ...account, user_id: user.id }])
                .select()
                .single();
            if (error) throw error;
            setAccounts(prev => [...prev, data]);
            return data;
        } catch (error) {
            console.error('Error adding account:', error);
            throw error;
        }
    };

    const updateAccount = async (id, updates) => {
        try {
            const { data, error } = await supabase
                .from('accounts')
                .update(updates)
                .eq('id', id)
                .select()
                .single();
            if (error) throw error;
            setAccounts(prev => prev.map(a => (a.id === id ? data : a)));
        } catch (error) {
            console.error('Error updating account:', error);
            throw error;
        }
    };

    const deleteAccount = async (id) => {
        try {
            const { error } = await supabase.from('accounts').delete().eq('id', id);
            if (error) throw error;
            setAccounts(prev => prev.filter(a => a.id !== id));
        } catch (error) {
            console.error('Error deleting account:', error);
            throw error;
        }
    };

    // Credit Card management
    const addCreditCard = async (card) => {
        try {
            const { data, error } = await supabase
                .from('credit_cards')
                .insert([{ ...card, user_id: user.id }])
                .select()
                .single();
            if (error) throw error;
            setCreditCards(prev => [...prev, data]);
            return data;
        } catch (error) {
            console.error('Error adding credit card:', error);
            throw error;
        }
    };

    const updateCreditCard = async (id, updates) => {
        try {
            const { data, error } = await supabase
                .from('credit_cards')
                .update(updates)
                .eq('id', id)
                .select()
                .single();
            if (error) throw error;
            setCreditCards(prev => prev.map(c => (c.id === id ? data : c)));
        } catch (error) {
            console.error('Error updating credit card:', error);
            throw error;
        }
    };

    const deleteCreditCard = async (id) => {
        try {
            const { error } = await supabase.from('credit_cards').delete().eq('id', id);
            if (error) throw error;
            setCreditCards(prev => prev.filter(c => c.id !== id));
        } catch (error) {
            console.error('Error deleting credit card:', error);
            throw error;
        }
    };

    // Transaction management
    const addTransaction = async (transaction) => {
        try {
            const { data, error } = await supabase
                .from('transactions')
                .insert([{
                    ...transaction,
                    user_id: user.id,
                    date: transaction.date || new Date().toISOString()
                }])
                .select()
                .single();

            if (error) throw error;
            setTransactions(prev => [data, ...prev]);

            // Update account balance or card bill if linked
            if (transaction.account_id) {
                const account = accounts.find(a => a.id === transaction.account_id);
                if (account) {
                    const newBalance = transaction.type === 'income'
                        ? Number(account.balance) + Number(transaction.amount)
                        : Number(account.balance) - Number(transaction.amount);
                    await updateAccount(account.id, { balance: newBalance });
                }
            } else if (transaction.card_id && transaction.type === 'expense') {
                const card = creditCards.find(c => c.id === transaction.card_id);
                if (card) {
                    const newBill = Number(card.current_bill) + Number(transaction.amount);
                    await updateCreditCard(card.id, { current_bill: newBill });
                }
            }

            return data;
        } catch (error) {
            console.error('Error adding transaction:', error);
            throw error;
        }
    };

    const updateTransaction = async (id, updates) => {
        try {
            const { data, error } = await supabase
                .from('transactions')
                .update(updates)
                .eq('id', id)
                .select()
                .single();

            if (error) throw error;
            setTransactions(prev => prev.map(t => (t.id === id ? data : t)));
        } catch (error) {
            console.error('Error updating transaction:', error);
            throw error;
        }
    };

    const deleteTransaction = async (id) => {
        try {
            const { error } = await supabase
                .from('transactions')
                .delete()
                .eq('id', id);

            if (error) throw error;
            setTransactions(prev => prev.filter(t => t.id !== id));
        } catch (error) {
            console.error('Error deleting transaction:', error);
            throw error;
        }
    };

    // Budget management
    const updateBudget = async (category, limit) => {
        try {
            const existing = budgets.find(b => b.category === category);
            let result;
            if (existing) {
                const { data, error } = await supabase
                    .from('budgets')
                    .update({ limit_amount: limit })
                    .eq('id', existing.id)
                    .select()
                    .single();
                if (error) throw error;
                result = data;
                setBudgets(prev => prev.map(b => b.id === existing.id ? result : b));
            } else {
                const { data, error } = await supabase
                    .from('budgets')
                    .insert([{ user_id: user.id, category, limit_amount: limit }])
                    .select()
                    .single();
                if (error) throw error;
                result = data;
                setBudgets(prev => [...prev, result]);
            }
            return result;
        } catch (error) {
            console.error('Error updating budget:', error);
            throw error;
        }
    };

    const deleteBudget = async (id) => {
        try {
            const { error } = await supabase.from('budgets').delete().eq('id', id);
            if (error) throw error;
            setBudgets(prev => prev.filter(b => b.id !== id));
        } catch (error) {
            console.error('Error deleting budget:', error);
            throw error;
        }
    };

    // Goal management
    const addGoal = async (goal) => {
        try {
            const { data, error } = await supabase
                .from('goals')
                .insert([{ ...goal, user_id: user.id, current_amount: goal.current_amount || 0 }])
                .select()
                .single();
            if (error) throw error;
            setGoals(prev => [...prev, data]);
            return data;
        } catch (error) {
            console.error('Error adding goal:', error);
            throw error;
        }
    };

    const updateGoal = async (id, updates) => {
        try {
            const { data, error } = await supabase
                .from('goals')
                .update(updates)
                .eq('id', id)
                .select()
                .single();
            if (error) throw error;
            setGoals(prev => prev.map(g => (g.id === id ? data : g)));
        } catch (error) {
            console.error('Error updating goal:', error);
            throw error;
        }
    };

    const deleteGoal = async (id) => {
        try {
            const { error } = await supabase.from('goals').delete().eq('id', id);
            if (error) throw error;
            setGoals(prev => prev.filter(g => g.id !== id));
        } catch (error) {
            console.error('Error deleting goal:', error);
            throw error;
        }
    };

    const toggleDarkMode = () => {
        setDarkMode(prev => !prev);
    };

    const value = {
        transactions,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        budgets,
        updateBudget,
        deleteBudget,
        goals,
        addGoal,
        updateGoal,
        deleteGoal,
        accounts,
        addAccount,
        updateAccount,
        deleteAccount,
        creditCards,
        addCreditCard,
        updateCreditCard,
        deleteCreditCard,
        darkMode,
        toggleDarkMode,
        loading
    };

    return (
        <FinanceContext.Provider value={value}>
            {children}
        </FinanceContext.Provider>
    );
};
