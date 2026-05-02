// API Base URL
const API_URL = '/api';

// DOM Elements
const expenseForm = document.getElementById('expenseForm');
const expensesList = document.getElementById('expensesList');
const totalAmount = document.getElementById('totalAmount');
const totalCount = document.getElementById('totalCount');
const formTitle = document.getElementById('formTitle');
const cancelBtn = document.getElementById('cancelBtn');
const refreshBtn = document.getElementById('refreshBtn');
const categorySection = document.getElementById('categorySection');
const categoryBreakdown = document.getElementById('categoryBreakdown');

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');

// Load saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark-theme');
    themeToggle.textContent = '☀️';
}

// Toggle theme function
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

// Add event listener for theme toggle
themeToggle.addEventListener('click', toggleTheme);

// Set default date to today
document.getElementById('date').valueAsDate = new Date();

// Load expenses on page load
loadExpenses();
loadStats();

// Form submission
expenseForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const expenseId = document.getElementById('expenseId').value;
    const expenseData = {
        description: document.getElementById('description').value,
        amount: parseFloat(document.getElementById('amount').value),
        category: document.getElementById('category').value,
        date: document.getElementById('date').value
    };

    try {
        if (expenseId) {
            // Update existing expense
            await updateExpense(expenseId, expenseData);
        } else {
            // Create new expense
            await createExpense(expenseData);
        }

        resetForm();
        loadExpenses();
        loadStats();
    } catch (error) {
        alert('Error saving expense: ' + error.message);
    }
});

// Cancel button
cancelBtn.addEventListener('click', resetForm);

// Refresh button
refreshBtn.addEventListener('click', () => {
    loadExpenses();
    loadStats();
});

// API Functions
async function loadExpenses() {
    expensesList.innerHTML = '<div class="loading">Loading expenses...</div>';

    try {
        const response = await fetch(`${API_URL}/expenses`);
        const expenses = await response.json();

        if (expenses.length === 0) {
            expensesList.innerHTML = '<p class="no-data">No expenses yet. Add your first expense above!</p>';
            return;
        }

        expensesList.innerHTML = expenses.map(expense => `
            <div class="expense-item">
                <div class="expense-info">
                    <div class="expense-description">${escapeHtml(expense.description)}</div>
                    <div class="expense-details">
                        ${getCategoryEmoji(expense.category)} ${expense.category} • ${formatDate(expense.date)}
                    </div>
                </div>
                <div class="expense-amount">$${expense.amount.toFixed(2)}</div>
                <div class="expense-actions">
                    <button class="btn btn-edit" onclick="editExpense(${expense.id})">✏️ Edit</button>
                    <button class="btn btn-danger" onclick="deleteExpense(${expense.id})">🗑️</button>
                </div>
            </div>
        `).join('');
    } catch (error) {
        expensesList.innerHTML = '<p class="no-data">Error loading expenses. Please try again.</p>';
        console.error('Error loading expenses:', error);
    }
}

async function loadStats() {
    try {
        const response = await fetch(`${API_URL}/stats`);
        const stats = await response.json();

        totalAmount.textContent = `$${stats.total.toFixed(2)}`;
        totalCount.textContent = stats.count;

        // Display category breakdown
        if (stats.byCategory && stats.byCategory.length > 0) {
            categorySection.style.display = 'block';
            categoryBreakdown.innerHTML = stats.byCategory.map(cat => `
                <div class="category-item">
                    <div>
                        <div class="category-name">${getCategoryEmoji(cat.category)} ${cat.category}</div>
                        <div class="category-stats">${cat.count} expense${cat.count > 1 ? 's' : ''}</div>
                    </div>
                    <div style="font-weight: bold; color: #667eea;">$${cat.total.toFixed(2)}</div>
                </div>
            `).join('');
        } else {
            categorySection.style.display = 'none';
        }
    } catch (error) {
        console.error('Error loading stats:', error);
    }
}

async function createExpense(expenseData) {
    const response = await fetch(`${API_URL}/expenses`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(expenseData)
    });

    if (!response.ok) {
        throw new Error('Failed to create expense');
    }

    return await response.json();
}

async function updateExpense(id, expenseData) {
    const response = await fetch(`${API_URL}/expenses/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(expenseData)
    });

    if (!response.ok) {
        throw new Error('Failed to update expense');
    }

    return await response.json();
}

async function deleteExpense(id) {
    if (!confirm('Are you sure you want to delete this expense?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/expenses/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Failed to delete expense');
        }

        loadExpenses();
        loadStats();
    } catch (error) {
        alert('Error deleting expense: ' + error.message);
    }
}

// Edit expense
function editExpense(id) {
    fetch(`${API_URL}/expenses/${id}`)
        .then(response => response.json())
        .then(expense => {
            document.getElementById('expenseId').value = expense.id;
            document.getElementById('description').value = expense.description;
            document.getElementById('amount').value = expense.amount;
            document.getElementById('category').value = expense.category;
            document.getElementById('date').value = expense.date;

            formTitle.textContent = 'Edit Expense';
            cancelBtn.style.display = 'inline-block';

            // Scroll to form
            document.querySelector('.form-container').scrollIntoView({ behavior: 'smooth' });
        })
        .catch(error => {
            alert('Error loading expense: ' + error.message);
        });
}

// Reset form
function resetForm() {
    expenseForm.reset();
    document.getElementById('expenseId').value = '';
    document.getElementById('date').valueAsDate = new Date();
    formTitle.textContent = 'Add New Expense';
    cancelBtn.style.display = 'none';
}

// Helper Functions
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function getCategoryEmoji(category) {
    const emojis = {
        'Food': '🍔',
        'Transport': '🚗',
        'Shopping': '🛍️',
        'Bills': '📄',
        'Entertainment': '🎬',
        'Health': '💊',
        'Other': '📦'
    };
    return emojis[category] || '📦';
}
