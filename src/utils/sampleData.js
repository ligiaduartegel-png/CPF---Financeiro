// Sample data for demonstration

export const CATEGORIES = {
    // Expense categories
    alimentacao: { name: 'Alimentação', type: 'expense', icon: 'UtensilsCrossed' },
    transporte: { name: 'Transporte', type: 'expense', icon: 'Car' },
    moradia: { name: 'Moradia', type: 'expense', icon: 'Home' },
    saude: { name: 'Saúde', type: 'expense', icon: 'Heart' },
    lazer: { name: 'Lazer', type: 'expense', icon: 'Gamepad2' },
    educacao: { name: 'Educação', type: 'expense', icon: 'GraduationCap' },
    outros_despesa: { name: 'Outros', type: 'expense', icon: 'MoreHorizontal' },

    // Income categories
    salario: { name: 'Salário', type: 'income', icon: 'Briefcase' },
    investimentos: { name: 'Investimentos', type: 'income', icon: 'TrendingUp' },
    outros_receita: { name: 'Outros', type: 'income', icon: 'DollarSign' },
};

export const getCategoryName = (categoryId) => {
    return CATEGORIES[categoryId]?.name || categoryId;
};

export const getCategoryIcon = (categoryId) => {
    return CATEGORIES[categoryId]?.icon || 'Circle';
};

// Generate sample transactions for the last 6 months
const generateSampleTransactions = () => {
    const transactions = [];
    const now = new Date();

    // Monthly salary (last 6 months)
    for (let i = 0; i < 6; i++) {
        const date = new Date(now.getFullYear(), now.getMonth() - i, 5);
        transactions.push({
            id: `salary-${i}`,
            description: 'Salário',
            amount: 5000,
            category: 'salario',
            type: 'income',
            date: date.toISOString(),
            recurrence: 'monthly'
        });
    }

    // Sample expenses for current month
    const currentMonthExpenses = [
        { description: 'Supermercado', amount: 450, category: 'alimentacao', daysAgo: 2 },
        { description: 'Restaurante', amount: 120, category: 'alimentacao', daysAgo: 5 },
        { description: 'Uber', amount: 45, category: 'transporte', daysAgo: 3 },
        { description: 'Gasolina', amount: 250, category: 'transporte', daysAgo: 7 },
        { description: 'Aluguel', amount: 1500, category: 'moradia', daysAgo: 1 },
        { description: 'Conta de luz', amount: 180, category: 'moradia', daysAgo: 10 },
        { description: 'Internet', amount: 100, category: 'moradia', daysAgo: 8 },
        { description: 'Academia', amount: 150, category: 'saude', daysAgo: 15 },
        { description: 'Farmácia', amount: 85, category: 'saude', daysAgo: 12 },
        { description: 'Cinema', amount: 60, category: 'lazer', daysAgo: 6 },
        { description: 'Streaming', amount: 40, category: 'lazer', daysAgo: 20 },
        { description: 'Curso online', amount: 200, category: 'educacao', daysAgo: 14 },
        { description: 'Livros', amount: 90, category: 'educacao', daysAgo: 18 },
    ];

    currentMonthExpenses.forEach((expense, index) => {
        const date = new Date(now);
        date.setDate(date.getDate() - expense.daysAgo);
        transactions.push({
            id: `expense-current-${index}`,
            description: expense.description,
            amount: expense.amount,
            category: expense.category,
            type: 'expense',
            date: date.toISOString(),
            recurrence: 'single'
        });
    });

    // Add some recurring expenses for previous months
    const recurringExpenses = [
        { description: 'Aluguel', amount: 1500, category: 'moradia' },
        { description: 'Internet', amount: 100, category: 'moradia' },
        { description: 'Academia', amount: 150, category: 'saude' },
    ];

    for (let month = 1; month < 6; month++) {
        recurringExpenses.forEach((expense, index) => {
            const date = new Date(now.getFullYear(), now.getMonth() - month, 10);
            transactions.push({
                id: `recurring-${month}-${index}`,
                description: expense.description,
                amount: expense.amount,
                category: expense.category,
                type: 'expense',
                date: date.toISOString(),
                recurrence: 'monthly'
            });
        });

        // Add random expenses for each month
        const randomExpenses = Math.floor(Math.random() * 5) + 3;
        for (let i = 0; i < randomExpenses; i++) {
            const categories = ['alimentacao', 'transporte', 'lazer', 'saude'];
            const category = categories[Math.floor(Math.random() * categories.length)];
            const amount = Math.floor(Math.random() * 300) + 50;
            const day = Math.floor(Math.random() * 28) + 1;

            const date = new Date(now.getFullYear(), now.getMonth() - month, day);
            transactions.push({
                id: `random-${month}-${i}`,
                description: `Despesa ${category}`,
                amount,
                category,
                type: 'expense',
                date: date.toISOString(),
                recurrence: 'single'
            });
        }
    }

    return transactions;
};

export const sampleTransactions = generateSampleTransactions();

export const sampleBudgets = [
    { category: 'alimentacao', limit: 800, spent: 570 },
    { category: 'transporte', limit: 400, spent: 295 },
    { category: 'moradia', limit: 2000, spent: 1780 },
    { category: 'saude', limit: 300, spent: 235 },
    { category: 'lazer', limit: 200, spent: 100 },
    { category: 'educacao', limit: 300, spent: 290 },
];

export const sampleGoals = [
    {
        id: 'goal-1',
        name: 'Viagem para Europa',
        targetAmount: 15000,
        currentAmount: 4500,
        deadline: new Date(2025, 11, 31).toISOString(),
        color: '#3b82f6'
    },
    {
        id: 'goal-2',
        name: 'Reserva de Emergência',
        targetAmount: 20000,
        currentAmount: 12000,
        deadline: new Date(2025, 5, 30).toISOString(),
        color: '#22c55e'
    },
    {
        id: 'goal-3',
        name: 'Carro Novo',
        targetAmount: 50000,
        currentAmount: 8000,
        deadline: new Date(2026, 11, 31).toISOString(),
        color: '#f59e0b'
    },
];
