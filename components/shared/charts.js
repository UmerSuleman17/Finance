// Charts Module - Handle all chart creation and updates

class ChartManager {
    constructor() {
        this.charts = new Map();
        this.chartColors = {
            primary: getComputedStyle(document.documentElement).getPropertyValue('--color-primary-500'),
            success: getComputedStyle(document.documentElement).getPropertyValue('--color-success'),
            warning: getComputedStyle(document.documentElement).getPropertyValue('--color-warning'),
            danger: getComputedStyle(document.documentElement).getPropertyValue('--color-danger'),
            info: getComputedStyle(document.documentElement).getPropertyValue('--color-info'),
            gray: getComputedStyle(document.documentElement).getPropertyValue('--color-gray-400')
        };
    }
    
    // Initialize all charts on page
    initCharts() {
        this.initExpenseChart();
        this.initIncomeExpenseChart();
        this.initSavingsChart();
        this.initCategoryChart();
        this.initBudgetChart();
        this.initForecastChart();
        this.initGoalProgressChart();
    }
    
    // Expense Breakdown Chart (Doughnut)
    initExpenseChart() {
        const ctx = document.getElementById('expenseChart');
        if (!ctx) return;
        
        const chart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Housing', 'Food', 'Transport', 'Entertainment', 'Shopping', 'Healthcare'],
                datasets: [{
                    data: [1200, 450, 300, 200, 150, 150],
                    backgroundColor: [
                        this.chartColors.primary,
                        this.chartColors.success,
                        this.chartColors.warning,
                        this.chartColors.danger,
                        '#8b5cf6',
                        '#06b6d4'
                    ],
                    borderWidth: 0,
                    borderRadius: 8
                }]
            },
            options: this.getChartOptions({
                plugins: {
                    legend: {
                        position: 'right'
                    },
                    tooltip: {
                        callbacks: {
                            label: (context) => {
                                const label = context.label || '';
                                const value = context.parsed || 0;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = Math.round((value / total) * 100);
                                return `${label}: $${value.toFixed(2)} (${percentage}%)`;
                            }
                        }
                    }
                }
            })
        });
        
        this.charts.set('expenseChart', chart);
    }
    
    // Income vs Expense Chart (Line)
    initIncomeExpenseChart() {
        const ctx = document.getElementById('incomeExpenseChart');
        if (!ctx) return;
        
        const chart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
                datasets: [
                    {
                        label: 'Income',
                        data: [4800, 4900, 5100, 5200, 5300, 5400, 5500],
                        borderColor: this.chartColors.success,
                        backgroundColor: this.chartColors.success + '20',
                        tension: 0.4,
                        fill: true
                    },
                    {
                        label: 'Expenses',
                        data: [2800, 2600, 2500, 2450, 2400, 2350, 2450],
                        borderColor: this.chartColors.danger,
                        backgroundColor: this.chartColors.danger + '20',
                        tension: 0.4,
                        fill: true
                    }
                ]
            },
            options: this.getChartOptions({
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: (value) => '$' + value
                        }
                    }
                }
            })
        });
        
        this.charts.set('incomeExpenseChart', chart);
    }
    
    // Savings Chart (Bar)
    initSavingsChart() {
        const ctx = document.getElementById('savingsChart');
        if (!ctx) return;
        
        const chart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Monthly Savings',
                    data: [2000, 2300, 2600, 2750, 2900, 3050],
                    backgroundColor: this.chartColors.success,
                    borderRadius: 6
                }]
            },
            options: this.getChartOptions({
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: (value) => '$' + value
                        }
                    }
                }
            })
        });
        
        this.charts.set('savingsChart', chart);
    }
    
    // Category Spending Chart (Horizontal Bar)
    initCategoryChart() {
        const ctx = document.getElementById('categoryChart');
        if (!ctx) return;
        
        const chart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Housing', 'Food', 'Transport', 'Entertainment', 'Shopping', 'Healthcare'],
                datasets: [{
                    data: [1200, 450, 300, 200, 150, 150],
                    backgroundColor: [
                        this.chartColors.primary,
                        this.chartColors.success,
                        this.chartColors.warning,
                        this.chartColors.danger,
                        '#8b5cf6',
                        '#06b6d4'
                    ],
                    borderRadius: 4
                }]
            },
            options: this.getChartOptions({
                indexAxis: 'y',
                scales: {
                    x: {
                        beginAtZero: true,
                        ticks: {
                            callback: (value) => '$' + value
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    }
                }
            })
        });
        
        this.charts.set('categoryChart', chart);
    }
    
    // Budget Utilization Chart (Radial Gauge)
    initBudgetChart() {
        const ctx = document.getElementById('budgetChart');
        if (!ctx) return;
        
        const chart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                datasets: [{
                    data: [61.25, 38.75],
                    backgroundColor: [
                        this.chartColors.primary,
                        this.chartColors.gray + '40'
                    ],
                    borderWidth: 0,
                    circumference: 180,
                    rotation: 270
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '80%',
                plugins: {
                    legend: { display: false },
                    tooltip: { enabled: false }
                }
            }
        });
        
        this.charts.set('budgetChart', chart);
    }
    
    // Forecast Chart (Line with fill)
    initForecastChart() {
        const ctx = document.getElementById('forecastChart');
        if (!ctx) return;
        
        const chart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Now', '1M', '2M', '3M', '4M', '5M', '6M'],
                datasets: [
                    {
                        label: 'Projected Balance',
                        data: [12450, 13500, 14500, 15600, 16800, 18100, 19500],
                        borderColor: this.chartColors.primary,
                        backgroundColor: this.chartColors.primary + '20',
                        tension: 0.4,
                        fill: true
                    },
                    {
                        label: 'Historical',
                        data: [11000, 11500, 11800, 12100, 12450, null, null],
                        borderColor: this.chartColors.gray,
                        backgroundColor: 'transparent',
                        tension: 0.4,
                        borderDash: [5, 5]
                    }
                ]
            },
            options: this.getChartOptions({
                scales: {
                    y: {
                        beginAtZero: false,
                        ticks: {
                            callback: (value) => '$' + value
                        }
                    }
                }
            })
        });
        
        this.charts.set('forecastChart', chart);
    }
    
    // Goal Progress Chart (Horizontal stacked bar)
    initGoalProgressChart() {
        const ctx = document.getElementById('goalProgressChart');
        if (!ctx) return;
        
        const chart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Emergency Fund', 'Hawaii Trip', 'New Laptop'],
                datasets: [
                    {
                        label: 'Completed',
                        data: [65, 64, 40],
                        backgroundColor: this.chartColors.success,
                        borderRadius: 4
                    },
                    {
                        label: 'Remaining',
                        data: [35, 36, 60],
                        backgroundColor: this.chartColors.gray + '40',
                        borderRadius: 4
                    }
                ]
            },
            options: this.getChartOptions({
                indexAxis: 'y',
                scales: {
                    x: {
                        stacked: true,
                        max: 100,
                        ticks: {
                            callback: (value) => value + '%'
                        }
                    },
                    y: {
                        stacked: true
                    }
                }
            })
        });
        
        this.charts.set('goalProgressChart', chart);
    }
    
    // Get common chart options
    getChartOptions(customOptions = {}) {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        const textColor = isDark ? '#f3f4f6' : '#374151';
        const gridColor = isDark ? '#4b5563' : '#e5e7eb';
        
        const defaultOptions = {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: textColor,
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                },
                tooltip: {
                    backgroundColor: isDark ? '#1f2937' : '#ffffff',
                    titleColor: textColor,
                    bodyColor: textColor,
                    borderColor: gridColor,
                    borderWidth: 1,
                    padding: 12,
                    cornerRadius: 6,
                    displayColors: true,
                    callbacks: {
                        labelColor: (context) => ({
                            borderColor: context.dataset.borderColor,
                            backgroundColor: context.dataset.backgroundColor
                        })
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        color: gridColor,
                        drawBorder: false
                    },
                    ticks: {
                        color: textColor
                    }
                },
                y: {
                    grid: {
                        color: gridColor,
                        drawBorder: false
                    },
                    ticks: {
                        color: textColor
                    }
                }
            },
            animation: {
                duration: 750,
                easing: 'easeOutQuart'
            }
        };
        
        return this.mergeDeep(defaultOptions, customOptions);
    }
    
    // Update chart theme
    updateChartTheme() {
        this.charts.forEach(chart => {
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            const textColor = isDark ? '#f3f4f6' : '#374151';
            const gridColor = isDark ? '#4b5563' : '#e5e7eb';
            
            // Update colors
            if (chart.options.plugins.legend?.labels) {
                chart.options.plugins.legend.labels.color = textColor;
            }
            
            if (chart.options.scales?.x) {
                chart.options.scales.x.grid.color = gridColor;
                chart.options.scales.x.ticks.color = textColor;
            }
            
            if (chart.options.scales?.y) {
                chart.options.scales.y.grid.color = gridColor;
                chart.options.scales.y.ticks.color = textColor;
            }
            
            chart.update();
        });
    }
    
    // Update chart data
    updateChart(chartId, newData) {
        const chart = this.charts.get(chartId);
        if (!chart) return;
        
        chart.data = newData;
        chart.update();
    }
    
    // Destroy chart
    destroyChart(chartId) {
        const chart = this.charts.get(chartId);
        if (chart) {
            chart.destroy();
            this.charts.delete(chartId);
        }
    }
    
    // Export chart as image
    exportChart(chartId, fileName = 'chart') {
        const chart = this.charts.get(chartId);
        if (!chart) return;
        
        const link = document.createElement('a');
        link.download = `${fileName}.png`;
        link.href = chart.toBase64Image();
        link.click();
    }
    
    // Utility function to deep merge objects
    mergeDeep(target, source) {
        const output = Object.assign({}, target);
        
        if (this.isObject(target) && this.isObject(source)) {
            Object.keys(source).forEach(key => {
                if (this.isObject(source[key])) {
                    if (!(key in target)) {
                        Object.assign(output, { [key]: source[key] });
                    } else {
                        output[key] = this.mergeDeep(target[key], source[key]);
                    }
                } else {
                    Object.assign(output, { [key]: source[key] });
                }
            });
        }
        
        return output;
    }
    
    isObject(item) {
        return item && typeof item === 'object' && !Array.isArray(item);
    }
}

// Initialize Chart Manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.chartManager = new ChartManager();
    chartManager.initCharts();
    
    // Update charts when theme changes
    document.addEventListener('themeChanged', () => {
        chartManager.updateChartTheme();
    });
});