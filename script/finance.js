// Finance logic - Calculations, formatting, and financial operations

class FinanceManager {
    constructor() {
        this.transactions = [];
        this.categories = [];
        this.budgets = [];
        this.goals = [];
    }
    
    // Calculate total balance
    calculateTotalBalance(transactions) {
        return transactions.reduce((total, transaction) => {
            return total + (transaction.type === 'income' ? transaction.amount : -transaction.amount);
        }, 0);
    }
    
    // Calculate monthly income
    calculateMonthlyIncome(transactions, month, year) {
        const startDate = new Date(year, month - 1, 1);
        const endDate = new Date(year, month, 0);
        
        return transactions
            .filter(t => {
                const date = new Date(t.date);
                return date >= startDate && date <= endDate && t.type === 'income';
            })
            .reduce((total, t) => total + t.amount, 0);
    }
    
    // Calculate monthly expenses
    calculateMonthlyExpenses(transactions, month, year) {
        const startDate = new Date(year, month - 1, 1);
        const endDate = new Date(year, month, 0);
        
        return transactions
            .filter(t => {
                const date = new Date(t.date);
                return date >= startDate && date <= endDate && t.type === 'expense';
            })
            .reduce((total, t) => total + t.amount, 0);
    }
    
    // Calculate savings rate
    calculateSavingsRate(income, expenses) {
        if (income === 0) return 0;
        return ((income - expenses) / income) * 100;
    }
    
    // Calculate budget utilization
    calculateBudgetUtilization(spent, budget) {
        if (budget === 0) return 0;
        return (spent / budget) * 100;
    }
    
    // Calculate average daily spending
    calculateDailyAverage(spent, daysInMonth) {
        return spent / daysInMonth;
    }
    
    // Categorize transactions
    categorizeTransaction(description, amount) {
        const categories = {
            'housing': ['rent', 'mortgage', 'electric', 'water', 'gas', 'internet', 'cable'],
            'food': ['groceries', 'restaurant', 'food', 'coffee', 'lunch', 'dinner', 'breakfast'],
            'transport': ['gas', 'uber', 'lyft', 'taxi', 'parking', 'toll', 'car', 'bus', 'train'],
            'entertainment': ['netflix', 'spotify', 'movie', 'concert', 'game', 'hobby'],
            'shopping': ['amazon', 'walmart', 'target', 'clothes', 'shoes', 'electronics'],
            'health': ['doctor', 'dentist', 'pharmacy', 'hospital', 'insurance'],
            'income': ['salary', 'paycheck', 'deposit', 'refund', 'bonus']
        };
        
        const desc = description.toLowerCase();
        
        for (const [category, keywords] of Object.entries(categories)) {
            if (keywords.some(keyword => desc.includes(keyword))) {
                return category;
            }
        }
        
        return amount > 0 ? 'income' : 'other';
    }
    
    // Calculate net worth
    calculateNetWorth(assets, liabilities) {
        return assets - liabilities;
    }
    
    // Project future balance
    projectFutureBalance(currentBalance, monthlySavings, months, interestRate = 0) {
        let projected = currentBalance;
        const monthlyRate = interestRate / 12 / 100;
        
        for (let i = 0; i < months; i++) {
            projected = projected * (1 + monthlyRate) + monthlySavings;
        }
        
        return projected;
    }
    
    // Calculate goal progress
    calculateGoalProgress(currentAmount, targetAmount) {
        if (targetAmount === 0) return 0;
        return (currentAmount / targetAmount) * 100;
    }
    
    // Calculate monthly contribution needed for goal
    calculateMonthlyContribution(targetAmount, months, currentAmount = 0, interestRate = 0) {
        if (months <= 0) return 0;
        
        const monthlyRate = interestRate / 12 / 100;
        const futureValue = targetAmount - currentAmount * Math.pow(1 + monthlyRate, months);
        
        if (monthlyRate === 0) {
            return futureValue / months;
        }
        
        return futureValue * monthlyRate / (Math.pow(1 + monthlyRate, months) - 1);
    }
    
    // Analyze spending patterns
    analyzeSpendingPatterns(transactions, period = 'month') {
        const analysis = {
            totalSpent: 0,
            byCategory: {},
            averageDaily: 0,
            highestSpendingDay: null,
            trends: []
        };
        
        // Group by category
        transactions.forEach(transaction => {
            if (transaction.type === 'expense') {
                analysis.totalSpent += transaction.amount;
                
                const category = transaction.category || 'uncategorized';
                analysis.byCategory[category] = (analysis.byCategory[category] || 0) + transaction.amount;
            }
        });
        
        // Calculate averages
        const daysInPeriod = period === 'month' ? 30 : period === 'week' ? 7 : 365;
        analysis.averageDaily = analysis.totalSpent / daysInPeriod;
        
        return analysis;
    }
    
    // Generate financial forecast
    generateFinancialForecast(currentBalance, income, expenses, months, assumptions = {}) {
        const forecast = [];
        let balance = currentBalance;
        const incomeGrowth = assumptions.incomeGrowth || 0.03;
        const expenseInflation = assumptions.expenseInflation || 0.025;
        const investmentReturn = assumptions.investmentReturn || 0.05;
        
        let projectedIncome = income;
        let projectedExpenses = expenses;
        
        for (let i = 1; i <= months; i++) {
            // Apply growth/inflation
            projectedIncome *= (1 + incomeGrowth / 12);
            projectedExpenses *= (1 + expenseInflation / 12);
            
            // Calculate monthly savings
            const monthlySavings = projectedIncome - projectedExpenses;
            
            // Apply investment returns
            const monthlyReturn = investmentReturn / 12;
            balance = balance * (1 + monthlyReturn) + monthlySavings;
            
            forecast.push({
                month: i,
                income: projectedIncome,
                expenses: projectedExpenses,
                savings: monthlySavings,
                balance: balance
            });
        }
        
        return forecast;
    }
    
    // Calculate debt repayment plan
    calculateDebtRepayment(debtAmount, interestRate, monthlyPayment, extraPayment = 0) {
        const monthlyRate = interestRate / 12 / 100;
        const totalPayment = monthlyPayment + extraPayment;
        
        if (totalPayment <= debtAmount * monthlyRate) {
            return { 
                error: 'Payment too low. Minimum payment should cover interest.',
                months: Infinity,
                totalInterest: Infinity
            };
        }
        
        let remaining = debtAmount;
        let months = 0;
        let totalInterest = 0;
        
        while (remaining > 0 && months < 600) { // Cap at 50 years
            const interest = remaining * monthlyRate;
            const principal = totalPayment - interest;
            
            remaining -= principal;
            totalInterest += interest;
            months++;
            
            if (remaining < 0) remaining = 0;
        }
        
        return {
            months: months,
            totalInterest: totalInterest,
            totalPaid: debtAmount + totalInterest
        };
    }
    
    // Format financial data for display
    formatFinancialData(data, type = 'currency') {
        switch(type) {
            case 'currency':
                return this.formatCurrency(data);
            case 'percentage':
                return this.formatPercentage(data);
            case 'number':
                return this.formatNumber(data);
            default:
                return data;
        }
    }
    
    formatCurrency(amount) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(amount);
    }
    
    formatPercentage(value) {
        return new Intl.NumberFormat('en-US', {
            style: 'percent',
            minimumFractionDigits: 1,
            maximumFractionDigits: 1
        }).format(value / 100);
    }
    
    formatNumber(value) {
        if (value >= 1000000) {
            return (value / 1000000).toFixed(1) + 'M';
        }
        if (value >= 1000) {
            return (value / 1000).toFixed(1) + 'K';
        }
        return value.toFixed(2);
    }
}

// Export FinanceManager
window.FinanceManager = FinanceManager;