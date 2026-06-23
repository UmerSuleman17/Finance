// Mock Data - Sample data for development and testing

class MockData {
    constructor() {
        this.transactions = this.generateTransactions();
        this.categories = this.generateCategories();
        this.budgets = this.generateBudgets();
        this.goals = this.generateGoals();
        this.accounts = this.generateAccounts();
    }
    
    // Generate sample transactions
    generateTransactions(count = 50) {
        const transactions = [];
        const categories = ['housing', 'food', 'transport', 'entertainment', 'shopping', 'health', 'income', 'other'];
        const descriptions = {
            housing: ['Monthly Rent', 'Electricity Bill', 'Internet Bill', 'Water Bill', 'Home Insurance'],
            food: ['Grocery Store', 'Restaurant Dinner', 'Coffee Shop', 'Lunch at Work', 'Food Delivery'],
            transport: ['Gas Station', 'Uber Ride', 'Parking Fee', 'Car Insurance', 'Public Transport'],
            entertainment: ['Netflix Subscription', 'Movie Tickets', 'Concert', 'Video Games', 'Music Subscription'],
            shopping: ['Amazon Purchase', 'Clothing Store', 'Electronics', 'Furniture', 'Gift Shop'],
            health: ['Doctor Visit', 'Pharmacy', 'Dental Checkup', 'Gym Membership', 'Health Insurance'],
            income: ['Monthly Salary', 'Freelance Work', 'Investment Dividends', 'Tax Refund', 'Bonus'],
            other: ['Bank Fee', 'Charity Donation', 'Miscellaneous', 'Transfer', 'Cash Withdrawal']
        };
        
        const accounts = ['Chase Checking', 'Chase Sapphire', 'Savings Account'];
        const statuses = ['completed', 'pending', 'failed'];
        
        // Start from 30 days ago
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - 30);
        
        for (let i = 0; i < count; i++) {
            const category = categories[Math.floor(Math.random() * categories.length)];
            const categoryDescs = descriptions[category];
            const description = categoryDescs[Math.floor(Math.random() * categoryDescs.length)];
            
            // Generate random date within last 30 days
            const date = new Date(startDate);
            date.setDate(date.getDate() + Math.floor(Math.random() * 30));
            
            // Generate amount based on category
            let amount;
            if (category === 'income') {
                amount = Math.random() * 5000 + 1000; // $1000-$6000
            } else if (category === 'housing') {
                amount = Math.random() * 1000 + 500; // $500-$1500
            } else {
                amount = Math.random() * 200 + 10; // $10-$210
            }
            
            // Round to 2 decimal places
            amount = Math.round(amount * 100) / 100;
            
            // Determine type based on category
            const type = category === 'income' ? 'income' : 'expense';
            
            transactions.push({
                id: `trans_${i + 1}`,
                date: date.toISOString().split('T')[0],
                description: description,
                category: category,
                amount: type === 'expense' ? -amount : amount,
                type: type,
                account: accounts[Math.floor(Math.random() * accounts.length)],
                status: statuses[Math.floor(Math.random() * statuses.length)],
                notes: '',
                tags: []
            });
        }
        
        // Sort by date (newest first)
        return transactions.sort((a, b) => new Date(b.date) - new Date(a.date));
    }
    
    // Generate sample categories
    generateCategories() {
        return [
            {
                id: 'cat_1',
                name: 'Housing',
                icon: 'fas fa-home',
                color: '#4f46e5',
                budget: 1500,
                spent: 1200,
                type: 'expense'
            },
            {
                id: 'cat_2',
                name: 'Food & Dining',
                icon: 'fas fa-utensils',
                color: '#10b981',
                budget: 600,
                spent: 450,
                type: 'expense'
            },
            {
                id: 'cat_3',
                name: 'Transportation',
                icon: 'fas fa-car',
                color: '#f59e0b',
                budget: 400,
                spent: 300,
                type: 'expense'
            },
            {
                id: 'cat_4',
                name: 'Entertainment',
                icon: 'fas fa-film',
                color: '#ef4444',
                budget: 300,
                spent: 200,
                type: 'expense'
            },
            {
                id: 'cat_5',
                name: 'Shopping',
                icon: 'fas fa-shopping-bag',
                color: '#8b5cf6',
                budget: 200,
                spent: 150,
                type: 'expense'
            },
            {
                id: 'cat_6',
                name: 'Healthcare',
                icon: 'fas fa-heartbeat',
                color: '#06b6d4',
                budget: 200,
                spent: 150,
                type: 'expense'
            },
            {
                id: 'cat_7',
                name: 'Income',
                icon: 'fas fa-money-check-alt',
                color: '#10b981',
                budget: 0,
                spent: 5200,
                type: 'income'
            },
            {
                id: 'cat_8',
                name: 'Other',
                icon: 'fas fa-ellipsis-h',
                color: '#6b7280',
                budget: 200,
                spent: 100,
                type: 'expense'
            }
        ];
    }
    
    // Generate sample budgets
    generateBudgets() {
        return [
            {
                id: 'budget_1',
                name: 'Monthly Budget',
                amount: 4000,
                spent: 2450,
                startDate: '2023-10-01',
                endDate: '2023-10-31',
                categories: this.generateCategories().filter(c => c.type === 'expense')
            }
        ];
    }
    
    // Generate sample goals
    generateGoals() {
        return [
            {
                id: 'goal_1',
                name: 'Emergency Fund',
                targetAmount: 10000,
                currentAmount: 6500,
                targetDate: '2024-06-30',
                icon: 'fas fa-shield-alt',
                color: '#4f46e5',
                monthlyContribution: 583,
                onTrack: true,
                progress: 65
            },
            {
                id: 'goal_2',
                name: 'Hawaii Vacation',
                targetAmount: 5000,
                currentAmount: 3200,
                targetDate: '2024-03-15',
                icon: 'fas fa-umbrella-beach',
                color: '#10b981',
                monthlyContribution: 450,
                onTrack: true,
                progress: 64
            },
            {
                id: 'goal_3',
                name: 'New Laptop',
                targetAmount: 2000,
                currentAmount: 800,
                targetDate: '2024-01-31',
                icon: 'fas fa-laptop',
                color: '#f59e0b',
                monthlyContribution: 400,
                onTrack: false,
                progress: 40
            }
        ];
    }
    
    // Generate sample accounts
    generateAccounts() {
        return [
            {
                id: 'acc_1',
                name: 'Chase Checking',
                type: 'checking',
                balance: 8450.75,
                number: '****4582',
                institution: 'Chase Bank',
                lastSync: new Date().toISOString()
            },
            {
                id: 'acc_2',
                name: 'Chase Sapphire',
                type: 'credit',
                balance: -1250.50,
                number: '****7391',
                institution: 'Chase Bank',
                creditLimit: 10000,
                dueDate: '2023-11-15',
                lastSync: new Date().toISOString()
            },
            {
                id: 'acc_3',
                name: 'Savings Account',
                type: 'savings',
                balance: 12580.00,
                number: '****9012',
                institution: 'Chase Bank',
                interestRate: 1.5,
                lastSync: new Date().toISOString()
            }
        ];
    }
    
    // Get financial summary
    getFinancialSummary() {
        const transactions = this.transactions;
        const categories = this.categories;
        const budgets = this.budgets[0];
        const accounts = this.accounts;
        
        // Calculate totals
        const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);
        
        const currentMonth = new Date().getMonth() + 1;
        const currentYear = new Date().getFullYear();
        
        const monthlyIncome = transactions
            .filter(t => t.type === 'income' && 
                new Date(t.date).getMonth() + 1 === currentMonth &&
                new Date(t.date).getFullYear() === currentYear)
            .reduce((sum, t) => sum + t.amount, 0);
        
        const monthlyExpenses = Math.abs(transactions
            .filter(t => t.type === 'expense' && 
                new Date(t.date).getMonth() + 1 === currentMonth &&
                new Date(t.date).getFullYear() === currentYear)
            .reduce((sum, t) => sum + t.amount, 0));
        
        const savingsRate = monthlyIncome > 0 ? 
            ((monthlyIncome - monthlyExpenses) / monthlyIncome) * 100 : 0;
        
        const budgetUtilization = budgets.amount > 0 ? 
            (budgets.spent / budgets.amount) * 100 : 0;
        
        return {
            totalBalance,
            monthlyIncome,
            monthlyExpenses,
            savingsRate,
            budgetUtilization,
            remainingBudget: budgets.amount - budgets.spent,
            dailyAverage: monthlyExpenses / 30 // Rough estimate
        };
    }
    
    // Get recent transactions
    getRecentTransactions(limit = 10) {
        return this.transactions.slice(0, limit);
    }
    
    // Get category breakdown
    getCategoryBreakdown() {
        const categories = {};
        
        this.transactions.forEach(transaction => {
            if (transaction.type === 'expense') {
                const category = transaction.category || 'other';
                categories[category] = (categories[category] || 0) + Math.abs(transaction.amount);
            }
        });
        
        return Object.entries(categories).map(([name, amount]) => ({
            name,
            amount,
            percentage: (amount / Object.values(categories).reduce((a, b) => a + b, 0)) * 100
        }));
    }
    
    // Get monthly trends
    getMonthlyTrends(months = 6) {
        const trends = [];
        const now = new Date();
        
        for (let i = months - 1; i >= 0; i--) {
            const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
            const month = date.getMonth() + 1;
            const year = date.getFullYear();
            
            const monthTransactions = this.transactions.filter(t => {
                const tDate = new Date(t.date);
                return tDate.getMonth() + 1 === month && tDate.getFullYear() === year;
            });
            
            const income = monthTransactions
                .filter(t => t.type === 'income')
                .reduce((sum, t) => sum + t.amount, 0);
            
            const expenses = Math.abs(monthTransactions
                .filter(t => t.type === 'expense')
                .reduce((sum, t) => sum + t.amount, 0));
            
            trends.push({
                month: date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
                income,
                expenses,
                savings: income - expenses,
                savingsRate: income > 0 ? ((income - expenses) / income) * 100 : 0
            });
        }
        
        return trends;
    }
    
    // Get forecast data
    getForecastData(months = 12) {
        const currentBalance = this.getFinancialSummary().totalBalance;
        const monthlySavings = this.getFinancialSummary().monthlyIncome - 
                               this.getFinancialSummary().monthlyExpenses;
        const forecast = [];
        
        let balance = currentBalance;
        
        for (let i = 1; i <= months; i++) {
            // Simple forecast with 5% annual return
            const monthlyReturn = 0.05 / 12;
            balance = balance * (1 + monthlyReturn) + monthlySavings;
            
            forecast.push({
                month: i,
                balance,
                savings: monthlySavings,
                date: new Date(new Date().getFullYear(), new Date().getMonth() + i, 1)
                    .toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
            });
        }
        
        return forecast;
    }
    
    // Generate CSV data for export
    generateCSVData(includeAll = true) {
        if (includeAll) {
            return this.transactions.map(t => ({
                Date: t.date,
                Description: t.description,
                Category: t.category,
                Amount: t.type === 'expense' ? -t.amount : t.amount,
                Type: t.type,
                Account: t.account,
                Status: t.status
            }));
        } else {
            return this.getRecentTransactions(100).map(t => ({
                Date: t.date,
                Description: t.description,
                Category: t.category,
                Amount: t.amount,
                Type: t.type
            }));
        }
    }
}

// Export MockData
window.MockData = MockData;