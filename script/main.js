// Main JavaScript file - Application initialization and global functionality

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Finance Dashboard initialized');
    
    // Set current date
    updateCurrentDate();
    
    // Initialize theme
    initTheme();
    
    // Initialize sidebar functionality
    initSidebar();
    
    // Initialize topbar functionality
    initTopbar();
    
    // Initialize page-specific functionality
    initPageFeatures();
    
    // Load initial data
    loadInitialData();
});

// Update current date display
function updateCurrentDate() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    const dateString = now.toLocaleDateString('en-US', options);
    
    const dateElements = document.querySelectorAll('#currentDate, .current-date');
    dateElements.forEach(el => {
        if (el) el.textContent = dateString;
    });
}

// Theme functionality
function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('finance-theme') || 'light';
    
    // Apply saved theme
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    if (themeToggle) {
        // Update toggle button icon
        updateThemeIcon(savedTheme);
        
        // Add click event
        themeToggle.addEventListener('click', toggleTheme);
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('finance-theme', newTheme);
    
    updateThemeIcon(newTheme);
    
    // Dispatch custom event for theme change
    document.dispatchEvent(new CustomEvent('themeChanged', { 
        detail: { theme: newTheme } 
    }));
}

function updateThemeIcon(theme) {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;
    
    const icon = themeToggle.querySelector('i');
    if (icon) {
        icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }
}

// Sidebar functionality
function initSidebar() {
    const sidebarToggle = document.getElementById('sidebarToggle');
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.querySelector('.sidebar');
    
    // Toggle sidebar on mobile
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', () => {
            sidebar?.classList.toggle('collapsed');
        });
    }
    
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            sidebar?.classList.toggle('mobile-open');
        });
    }
    
    // Handle sidebar navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Update active state
            navLinks.forEach(l => l.parentElement.classList.remove('active'));
            this.parentElement.classList.add('active');
            
            // Update current page in breadcrumb
            const pageName = this.getAttribute('data-page') || 'Dashboard';
            const currentPage = document.getElementById('currentPage');
            if (currentPage) {
                currentPage.textContent = pageName.charAt(0).toUpperCase() + pageName.slice(1);
            }
            
            // On mobile, close sidebar after navigation
            if (window.innerWidth < 768) {
                sidebar?.classList.remove('mobile-open');
            }
        });
    });
    
    // User menu toggle
    const userMenuToggle = document.getElementById('userMenuToggle');
    const userMenu = document.getElementById('userMenu');
    
    if (userMenuToggle && userMenu) {
        userMenuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            userMenu.classList.toggle('show');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', () => {
            userMenu.classList.remove('show');
        });
        
        userMenu.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }
}

// Topbar functionality
function initTopbar() {
    // Search functionality
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(function(e) {
            const query = e.target.value.trim();
            if (query.length > 2) {
                performSearch(query);
            }
        }, 300));
    }
    
    // Notification dropdown
    const notificationBtn = document.getElementById('notificationBtn');
    if (notificationBtn) {
        notificationBtn.addEventListener('click', showNotifications);
    }
    
    // Quick add transaction
    const quickAddBtn = document.getElementById('quickAddBtn');
    if (quickAddBtn) {
        quickAddBtn.addEventListener('click', showQuickAddModal);
    }
}

// Page-specific initialization
function initPageFeatures() {
    const currentPage = getCurrentPage();
    
    switch(currentPage) {
        case 'dashboard':
            initDashboard();
            break;
        case 'transactions':
            initTransactionsPage();
            break;
        case 'reports':
            initReportsPage();
            break;
        case 'settings':
            initSettingsPage();
            break;
    }
}

function getCurrentPage() {
    const path = window.location.pathname;
    if (path.includes('transactions')) return 'transactions';
    if (path.includes('reports')) return 'reports';
    if (path.includes('settings')) return 'settings';
    return 'dashboard';
}

function initDashboard() {
    console.log('Initializing dashboard...');
    // Dashboard-specific initialization
    // This will be extended by other modules
}

// Data loading
async function loadInitialData() {
    try {
        // Load financial data
        const financialData = await loadFinancialData();
        updateDashboardStats(financialData);
        
        // Load recent transactions
        const transactions = await loadRecentTransactions();
        updateRecentTransactions(transactions);
        
    } catch (error) {
        console.error('Error loading initial data:', error);
        showNotification('Failed to load data. Please refresh the page.', 'error');
    }
}

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2
    }).format(amount);
}

function formatPercentage(value) {
    return new Intl.NumberFormat('en-US', {
        style: 'percent',
        minimumFractionDigits: 1,
        maximumFractionDigits: 1
    }).format(value / 100);
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    const container = document.getElementById('notificationContainer') || createNotificationContainer();
    container.appendChild(notification);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        notification.classList.add('fade-out');
        setTimeout(() => notification.remove(), 300);
    }, 5000);
    
    // Close button
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.classList.add('fade-out');
        setTimeout(() => notification.remove(), 300);
    });
}

function getNotificationIcon(type) {
    switch(type) {
        case 'success': return 'check-circle';
        case 'error': return 'exclamation-circle';
        case 'warning': return 'exclamation-triangle';
        default: return 'info-circle';
    }
}

function createNotificationContainer() {
    const container = document.createElement('div');
    container.id = 'notificationContainer';
    container.className = 'notification-container';
    document.body.appendChild(container);
    return container;
}

// Export utility functions
window.FinanceDashboard = {
    formatCurrency,
    formatPercentage,
    showNotification,
    debounce
};