// FinWise - Financial Inclusion Platform
// Main JavaScript Application

// Global Variables
let currentQuizQuestion = 0;
let quizAnswers = [];
let expenseChart, trendChart;
let allTransactions = [];
let currentExpensePeriod = 'month';
let currentTrendPeriod = 'month';
let currentCardIndex = 0;
let filteredCards = [];
let currentCategory = 'all';
let currentBudgetCardIndex = 0;
let filteredBudgetCards = [];
let currentBudgetCategory = 'all';
let lastApiCall = 0;
let apiCallCount = 0;
let filteredQuizQuestions = [];
let currentQuizCategory = 'all';
let showQuizFeedback = false;

// Learning Cards Data
const learningCards = [
  // Banking Category
  {
    id: 1,
    category: "banking",
    title: "CIBIL Score",
    description: "Your credit score is a 3-digit number (300-900) that represents your creditworthiness. It's like a financial report card that lenders use to decide whether to approve your loan applications.",
    icon: "fas fa-chart-line",
    importance: "critical",
    tips: [
      "Check your CIBIL score regularly (free once a year)",
      "Pay all EMIs and credit card bills on time",
      "Keep credit utilization below 30%",
      "Don't apply for multiple loans simultaneously"
    ]
  },
  {
    id: 2,
    category: "banking",
    title: "MAB (Minimum Average Balance)",
    description: "The minimum amount you must maintain in your savings account to avoid penalty charges. Different banks have different MAB requirements ranging from ₹1,000 to ₹10,000.",
    icon: "fas fa-piggy-bank",
    importance: "high",
    tips: [
      "Check your bank's MAB requirement",
      "Set up alerts for low balance",
      "Consider zero-balance accounts if available",
      "Keep emergency fund above MAB level"
    ]
  },
  {
    id: 3,
    category: "banking",
    title: "UPI Payments",
    description: "Unified Payments Interface (UPI) is India's most popular digital payment system. It allows instant money transfers using just a mobile number or QR code.",
    icon: "fas fa-mobile-alt",
    importance: "critical",
    tips: [
      "Always verify recipient details before sending",
      "Use UPI PIN for security",
      "Check transaction history regularly",
      "Enable transaction notifications"
    ]
  },
  // Investment Category
  {
    id: 4,
    category: "investment",
    title: "SIP (Systematic Investment Plan)",
    description: "A disciplined way to invest in mutual funds by investing a fixed amount regularly. It helps in rupee cost averaging and building wealth over time.",
    icon: "fas fa-chart-pie",
    importance: "high",
    tips: [
      "Start with small amounts (₹500-1000)",
      "Invest consistently every month",
      "Choose funds based on your risk appetite",
      "Review and rebalance annually"
    ]
  },
  {
    id: 5,
    category: "investment",
    title: "Fixed Deposits",
    description: "A safe investment option where you deposit money for a fixed period at a predetermined interest rate. Offers guaranteed returns and capital protection.",
    icon: "fas fa-lock",
    importance: "medium",
    tips: [
      "Compare interest rates across banks",
      "Consider tax implications on interest",
      "Don't break FD before maturity",
      "Use for short-term goals (1-3 years)"
    ]
  },
  {
    id: 6,
    category: "investment",
    title: "Emergency Fund",
    description: "A separate savings account with 3-6 months of expenses. This acts as a financial safety net for unexpected situations like job loss or medical emergencies.",
    icon: "fas fa-shield-alt",
    importance: "critical",
    tips: [
      "Build 3-6 months of expenses",
      "Keep in high-yield savings account",
      "Don't invest emergency fund in stocks",
      "Replenish after using it"
    ]
  },
  // Credit Category
  {
    id: 7,
    category: "credit",
    title: "Credit Cards",
    description: "A payment card that allows you to borrow money up to a certain limit. When used wisely, it can help build credit history and provide rewards.",
    icon: "fas fa-credit-card",
    importance: "high",
    tips: [
      "Pay full amount before due date",
      "Use only 30% of credit limit",
      "Choose cards with good rewards",
      "Never use for cash advances"
    ]
  },
  {
    id: 8,
    category: "credit",
    title: "Credit History",
    description: "A record of your borrowing and repayment activities. A good credit history helps you get better loan terms and lower interest rates.",
    icon: "fas fa-history",
    importance: "critical",
    tips: [
      "Start building credit early",
      "Pay all bills on time",
      "Keep old accounts open",
      "Monitor your credit report regularly"
    ]
  },
  // Budgeting Category
  {
    id: 9,
    category: "budgeting",
    title: "50-30-20 Rule",
    description: "A simple budgeting rule: allocate 50% for needs, 30% for wants, and 20% for savings and investments. This helps maintain financial balance.",
    icon: "fas fa-percentage",
    importance: "high",
    tips: [
      "Track all expenses for a month first",
      "Adjust percentages based on your situation",
      "Automate savings transfers",
      "Review and adjust monthly"
    ]
  },
  {
    id: 10,
    category: "budgeting",
    title: "Expense Tracking",
    description: "The practice of recording all your spending to understand where your money goes. This awareness is the first step towards better financial control.",
    icon: "fas fa-receipt",
    importance: "high",
    tips: [
      "Use apps or simple spreadsheets",
      "Record every expense, even small ones",
      "Categorize your spending",
      "Review weekly and monthly"
    ]
  },
  // Loans Category
  {
    id: 11,
    category: "loans",
    title: "EMI Calculation",
    description: "Equated Monthly Installment is the fixed amount you pay monthly for loans. It includes both principal and interest components.",
    icon: "fas fa-calculator",
    importance: "critical",
    tips: [
      "Use EMI calculators before taking loans",
      "Ensure EMI is less than 40% of income",
      "Consider prepayment to save interest",
      "Compare interest rates from multiple lenders"
    ]
  },
  {
    id: 12,
    category: "loans",
    title: "Avoid Debt Traps",
    description: "Be cautious with small personal loans from apps and instant loan providers. They often have high interest rates and can lead to debt cycles.",
    icon: "fas fa-exclamation-triangle",
    importance: "critical",
    tips: [
      "Avoid instant loan apps",
      "Read all terms and conditions",
      "Calculate total cost before borrowing",
      "Build emergency fund instead of taking loans"
    ]
  }
];

// Banking Terms Data (for backward compatibility)
const bankingTerms = learningCards.filter(card => card.category === "banking").map(card => ({
  term: card.title,
  description: card.description,
  icon: card.icon,
  importance: card.importance === "critical" ? "Critical" : card.importance === "high" ? "Important" : "Important"
}));

// Budget Tips Cards Data
const budgetTipsCards = [
  // Saving Category
  {
    id: 1,
    category: "saving",
    title: "50-30-20 Rule",
    description: "Allocate 50% for needs, 30% for wants, and 20% for savings and investments. This simple rule helps maintain financial balance and ensures you're saving regularly.",
    icon: "fas fa-percentage",
    difficulty: "easy",
    actions: [
      "Calculate your monthly take-home pay",
      "Set up automatic transfers to savings",
      "Track your spending in each category",
      "Adjust percentages based on your situation"
    ]
  },
  {
    id: 2,
    category: "saving",
    title: "Emergency Fund First",
    description: "Build an emergency fund with 3-6 months of expenses before investing. This provides a safety net for unexpected situations like job loss or medical emergencies.",
    icon: "fas fa-shield-alt",
    difficulty: "medium",
    actions: [
      "Calculate 3-6 months of essential expenses",
      "Open a high-yield savings account",
      "Set up automatic monthly transfers",
      "Don't touch it unless it's a true emergency"
    ]
  },
  {
    id: 3,
    category: "saving",
    title: "Pay Yourself First",
    description: "Transfer money to savings immediately when you receive your salary, before spending on anything else. This ensures you save consistently every month.",
    icon: "fas fa-piggy-bank",
    difficulty: "easy",
    actions: [
      "Set up automatic transfer on payday",
      "Start with 10% of your income",
      "Gradually increase the percentage",
      "Treat savings like a fixed expense"
    ]
  },
  // Spending Category
  {
    id: 4,
    category: "spending",
    title: "Track Every Expense",
    description: "Record every single expense, no matter how small. This awareness is the first step towards better financial control and helps identify spending patterns.",
    icon: "fas fa-receipt",
    difficulty: "medium",
    actions: [
      "Use a budgeting app or simple spreadsheet",
      "Record expenses immediately after purchase",
      "Categorize all spending",
      "Review weekly and monthly patterns"
    ]
  },
  {
    id: 5,
    category: "spending",
    title: "24-Hour Rule",
    description: "Wait 24 hours before making any non-essential purchase over ₹1000. This cooling-off period helps prevent impulse buying and saves money.",
    icon: "fas fa-clock",
    difficulty: "easy",
    actions: [
      "Ask yourself if you really need it",
      "Compare prices online",
      "Consider if it fits your budget",
      "Sleep on it before deciding"
    ]
  },
  {
    id: 6,
    category: "spending",
    title: "Use Cash for Variable Expenses",
    description: "Use cash for categories like entertainment, dining out, and shopping. Physical money feels more real and helps you spend less than using cards.",
    icon: "fas fa-money-bill-wave",
    difficulty: "easy",
    actions: [
      "Withdraw weekly cash for variable expenses",
      "Leave cards at home when shopping",
      "Use envelopes for different categories",
      "Track what you spend in cash"
    ]
  },
  // Planning Category
  {
    id: 7,
    category: "planning",
    title: "Zero-Based Budgeting",
    description: "Give every rupee a job by assigning all your income to specific categories. This ensures no money is wasted and every rupee has a purpose.",
    icon: "fas fa-calculator",
    difficulty: "hard",
    actions: [
      "List all your income sources",
      "List all your expenses and savings goals",
      "Assign every rupee to a category",
      "Adjust until income equals expenses"
    ]
  },
  {
    id: 8,
    category: "planning",
    title: "Set SMART Financial Goals",
    description: "Create Specific, Measurable, Achievable, Relevant, and Time-bound financial goals. This gives you clear direction and motivation to save.",
    icon: "fas fa-bullseye",
    difficulty: "medium",
    actions: [
      "Write down specific financial goals",
      "Set realistic timelines",
      "Break large goals into smaller milestones",
      "Review and adjust goals regularly"
    ]
  },
  // Tracking Category
  {
    id: 9,
    category: "tracking",
    title: "Weekly Budget Reviews",
    description: "Review your budget and spending every week. This helps you stay on track and make adjustments before small problems become big ones.",
    icon: "fas fa-chart-line",
    difficulty: "easy",
    actions: [
      "Set a weekly review time",
      "Compare actual vs planned spending",
      "Identify any overspending categories",
      "Adjust the following week's budget"
    ]
  },
  {
    id: 10,
    category: "tracking",
    title: "Use Budgeting Apps",
    description: "Leverage technology to make budgeting easier. Apps can automatically categorize expenses, send alerts, and provide insights into your spending habits.",
    icon: "fas fa-mobile-alt",
    difficulty: "easy",
    actions: [
      "Research and choose a reliable app",
      "Link your bank accounts securely",
      "Set up spending alerts",
      "Review app insights regularly"
    ]
  }
];

// Quiz Questions Data
const quizQuestions = [
  {
    id: 1,
    category: "banking",
    question: "What is a CIBIL score and what range is considered good?",
    options: [
      "A credit score from 300-900, where 750+ is good",
      "A bank balance indicator from 0-1000",
      "A loan amount calculator",
      "A savings account interest rate"
    ],
    correct: 0,
    explanation: "CIBIL score ranges from 300-900. A score of 750+ is considered good and helps get better loan terms."
  },
  {
    id: 2,
    category: "banking",
    question: "What happens if you don't maintain MAB (Minimum Average Balance)?",
    options: [
      "Your account gets closed immediately",
      "You pay penalty charges",
      "You get better interest rates",
      "Nothing happens"
    ],
    correct: 1,
    explanation: "Banks charge penalty fees (usually ₹100-500) if you don't maintain the required minimum balance."
  },
  {
    id: 3,
    category: "investment",
    question: "What is the main advantage of SIP (Systematic Investment Plan)?",
    options: [
      "Guaranteed high returns",
      "Rupee cost averaging and disciplined investing",
      "No risk involved",
      "Immediate liquidity"
    ],
    correct: 1,
    explanation: "SIP helps in rupee cost averaging by investing fixed amounts regularly, reducing market timing risk."
  },
  {
    id: 4,
    category: "banking",
    question: "Which document is mandatory for opening a bank account?",
    options: [
      "Driving License only",
      "KYC documents (ID + Address proof)",
      "Birth Certificate",
      "School Certificate"
    ],
    correct: 1,
    explanation: "KYC (Know Your Customer) documents including ID proof and address proof are mandatory for bank accounts."
  },
  {
    id: 5,
    category: "banking",
    question: "What is the minimum amount for RTGS transfer?",
    options: [
      "₹10,000",
      "₹50,000",
      "₹2,00,000",
      "No minimum limit"
    ],
    correct: 2,
    explanation: "RTGS has a minimum transfer amount of ₹2 lakh and is processed in real-time."
  },
  {
    id: 6,
    category: "loans",
    question: "What does EMI stand for?",
    options: [
      "Equal Monthly Investment",
      "Equated Monthly Installment",
      "Electronic Money Interface",
      "Emergency Money Index"
    ],
    correct: 1,
    explanation: "EMI stands for Equated Monthly Installment - the fixed monthly payment for loans."
  },
  {
    id: 7,
    category: "investment",
    question: "Which is safer: FD or Stock Market?",
    options: [
      "Stock Market",
      "Both are equally safe",
      "Fixed Deposit",
      "Depends on the bank"
    ],
    correct: 2,
    explanation: "Fixed Deposits are safer as they offer guaranteed returns, while stocks are subject to market volatility."
  },
  {
    id: 8,
    category: "banking",
    question: "What is the purpose of PAN card in financial transactions?",
    options: [
      "Identity verification only",
      "Tax tracking and compliance",
      "Address proof",
      "Bank account linking"
    ],
    correct: 1,
    explanation: "PAN is primarily used for tax tracking and compliance in financial transactions above certain limits."
  },
  {
    question: "What happens if you miss EMI payments?",
    options: [
      "Nothing happens",
      "Late fees and impact on credit score",
      "Account gets closed",
      "Interest rate increases"
    ],
    correct: 1,
    explanation: "Missing EMI payments results in late fees and negatively impacts your CIBIL score."
  },
  {
    question: "Which is better for small regular investments?",
    options: [
      "Fixed Deposit",
      "SIP in Mutual Funds",
      "Savings Account",
      "Gold Investment"
    ],
    correct: 1,
    explanation: "SIP in mutual funds is ideal for small regular investments due to flexibility and potential for higher returns."
  }
];

// Budget Tips Data
const budgetTips = [
  {
    title: "50-30-20 Rule",
    description: "Allocate 50% for needs, 30% for wants, and 20% for savings. This simple rule helps maintain financial balance.",
    icon: "fas fa-percentage",
    tags: ["Budgeting", "Savings", "Basics"],
    priority: "High"
  },
  {
    title: "Emergency Fund First",
    description: "Build an emergency fund covering 3-6 months of expenses before investing. This protects you from financial shocks.",
    icon: "fas fa-shield-alt",
    tags: ["Emergency", "Safety", "Priority"],
    priority: "Critical"
  },
  {
    title: "Track Every Expense",
    description: "Record all expenses, even small ones. Use apps or simple spreadsheets. Awareness leads to better control.",
    icon: "fas fa-receipt",
    tags: ["Tracking", "Awareness", "Control"],
    priority: "High"
  },
  {
    title: "Avoid Impulse Purchases",
    description: "Wait 24-48 hours before buying non-essential items. Most impulse purchases are regretted later.",
    icon: "fas fa-clock",
    tags: ["Discipline", "Spending", "Control"],
    priority: "Medium"
  },
  {
    title: "Use UPI Wisely",
    description: "UPI makes spending easy but track it. Set daily limits and review transactions regularly.",
    icon: "fas fa-mobile-alt",
    tags: ["Digital", "UPI", "Limits"],
    priority: "Medium"
  },
  {
    title: "Compare Before Buying",
    description: "Always compare prices online before major purchases. Use price comparison websites and apps.",
    icon: "fas fa-search",
    tags: ["Research", "Savings", "Smart Shopping"],
    priority: "Medium"
  },
  {
    title: "Automate Savings",
    description: "Set up automatic transfers to savings account on salary day. Pay yourself first before spending.",
    icon: "fas fa-robot",
    tags: ["Automation", "Savings", "Discipline"],
    priority: "High"
  },
  {
    title: "Review Subscriptions",
    description: "Audit all subscriptions monthly. Cancel unused services like streaming, gym memberships, etc.",
    icon: "fas fa-list-check",
    tags: ["Subscriptions", "Review", "Savings"],
    priority: "Medium"
  },
  {
    title: "Cook at Home",
    description: "Reduce food delivery and restaurant visits. Cooking at home saves 60-70% on food expenses.",
    icon: "fas fa-utensils",
    tags: ["Food", "Savings", "Health"],
    priority: "Medium"
  },
  {
    title: "Use Credit Cards Smartly",
    description: "Pay full amount before due date to avoid interest. Use rewards and cashback to your advantage.",
    icon: "fas fa-credit-card",
    tags: ["Credit", "Rewards", "Interest"],
    priority: "High"
  },
  {
    title: "Invest in SIPs",
    description: "Start with small SIP amounts (₹500-1000). Consistency matters more than the amount invested.",
    icon: "fas fa-chart-line",
    tags: ["Investment", "SIP", "Long-term"],
    priority: "High"
  },
  {
    title: "Avoid Small Loans",
    description: "Avoid small personal loans from apps. They have high interest rates and can trap you in debt cycles.",
    icon: "fas fa-exclamation-triangle",
    tags: ["Loans", "Debt", "Warning"],
    priority: "Critical"
  }
];

// Sample Transactions Data (Simplified to 10 transactions)
const sampleTransactions = [
  {
    id: 1,
    description: "Salary Credit",
    amount: 45000,
    type: "income",
    category: "Salary",
    date: "2025-01-15",
    time: "09:00",
    icon: "fas fa-arrow-up"
  },
  {
    id: 2,
    description: "Rent Payment",
    amount: -15000,
    type: "expense",
    category: "Housing",
    date: "2025-01-10",
    time: "10:30",
    icon: "fas fa-home"
  },
  {
    id: 3,
    description: "Grocery Shopping",
    amount: -3500,
    type: "expense",
    category: "Food",
    date: "2025-01-14",
    time: "18:45",
    icon: "fas fa-shopping-cart"
  },
  {
    id: 4,
    description: "Uber Ride",
    amount: -250,
    type: "expense",
    category: "Transport",
    date: "2025-01-14",
    time: "19:20",
    icon: "fas fa-car"
  },
  {
    id: 5,
    description: "Netflix Subscription",
    amount: -199,
    type: "expense",
    category: "Entertainment",
    date: "2025-01-12",
    time: "08:00",
    icon: "fas fa-tv"
  },
  {
    id: 6,
    description: "SIP Investment",
    amount: -5000,
    type: "investment",
    category: "Investment",
    date: "2025-01-10",
    time: "11:00",
    icon: "fas fa-chart-line"
  },
  {
    id: 7,
    description: "Electricity Bill",
    amount: -1200,
    type: "expense",
    category: "Bills",
    date: "2025-01-08",
    time: "14:30",
    icon: "fas fa-bolt"
  },
  {
    id: 8,
    description: "Coffee with Friends",
    amount: -450,
    type: "expense",
    category: "Food",
    date: "2025-01-13",
    time: "16:00",
    icon: "fas fa-coffee"
  },
  {
    id: 9,
    description: "Amazon Purchase",
    amount: -1200,
    type: "expense",
    category: "Shopping",
    date: "2025-01-11",
    time: "20:15",
    icon: "fas fa-shopping-bag"
  },
  {
    id: 10,
    description: "Gym Membership",
    amount: -800,
    type: "expense",
    category: "Others",
    date: "2025-01-05",
    time: "07:00",
    icon: "fas fa-dumbbell"
  }
];

// Initialize Application
document.addEventListener('DOMContentLoaded', function () {
  initializeApp();
});

function initializeApp() {
  // Initialize transactions data
  allTransactions = [...sampleTransactions];

  setupNavigation();
  loadDashboard();
  loadBankingTerms();
  loadBudgetTips();
  initializeQuiz();
  setupChatbot();
  setupCharts();
  setupDataEntry();
  setupChartControls();
  setupTransactionFilters();
  setupModal();
  setupSwipeCards();
  setupBudgetSwipeCards();

  // Show Dashboard section by default
  showSection('dashboard');
}

// Navigation Functions
function setupNavigation() {
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      showSection(targetId);

      // Update active link
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      // Close mobile menu
      navMenu.classList.remove('active');
    });
  });

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

function showSection(sectionId) {
  const sections = document.querySelectorAll('section');
  sections.forEach(section => {
    section.style.display = 'none';
  });

  const targetSection = document.getElementById(sectionId);
  if (targetSection) {
    targetSection.style.display = 'block';
    targetSection.scrollIntoView({ behavior: 'smooth' });
  }
}

// Dashboard Functions
function loadDashboard() {
  loadTransactions();
  updateFinancialOverview();
}

function loadTransactions(filter = 'all') {
  const transactionsList = document.getElementById('transactionsList');
  if (!transactionsList) return;

  let filteredTransactions = [...allTransactions];

  // Apply filter based on selection
  switch (filter) {
    case 'current-month':
      const currentMonth = new Date().toISOString().slice(0, 7); // YYYY-MM
      filteredTransactions = allTransactions.filter(t => t.date.startsWith(currentMonth));
      break;
    case 'last-month':
      const lastMonth = new Date();
      lastMonth.setMonth(lastMonth.getMonth() - 1);
      const lastMonthStr = lastMonth.toISOString().slice(0, 7);
      filteredTransactions = allTransactions.filter(t => t.date.startsWith(lastMonthStr));
      break;
    case 'last-3-months':
      const threeMonthsAgo = new Date();
      threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
      filteredTransactions = allTransactions.filter(t => new Date(t.date) >= threeMonthsAgo);
      break;
    case 'all':
    default:
      filteredTransactions = allTransactions;
      break;
  }

  // Sort transactions by date (newest first) and show recent 10
  const recentTransactions = filteredTransactions
    .sort((a, b) => new Date(b.date + ' ' + b.time) - new Date(a.date + ' ' + a.time))
    .slice(0, 10);

  transactionsList.innerHTML = recentTransactions.map(transaction => `
    <div class="transaction-item">
      <div class="transaction-info">
        <div class="transaction-icon" style="background: ${getCategoryColor(transaction.category)}">
          <i class="${transaction.icon}"></i>
        </div>
        <div class="transaction-details">
          <h4>${transaction.description}</h4>
          <p>${transaction.category} • ${formatDate(transaction.date)} ${transaction.time ? '• ' + transaction.time : ''}</p>
        </div>
      </div>
      <div class="transaction-amount ${transaction.amount > 0 ? 'positive' : 'negative'}">
        ${transaction.amount > 0 ? '+' : ''}₹${Math.abs(transaction.amount).toLocaleString()}
      </div>
    </div>
  `).join('');
}

function getCategoryColor(category) {
  const colors = {
    'Salary': 'linear-gradient(135deg, #10b981, #059669)',
    'Housing': 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    'Food': 'linear-gradient(135deg, #f59e0b, #d97706)',
    'Transport': 'linear-gradient(135deg, #ef4444, #dc2626)',
    'Entertainment': 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
    'Investment': 'linear-gradient(135deg, #06b6d4, #0891b2)'
  };
  return colors[category] || 'linear-gradient(135deg, #6b7280, #4b5563)';
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short'
  });
}

function updateFinancialOverview() {
  // Calculate totals from all transactions
  const totalIncome = allTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = Math.abs(allTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0));

  const totalInvestments = Math.abs(allTransactions
    .filter(t => t.type === 'investment')
    .reduce((sum, t) => sum + t.amount, 0));

  const savings = totalIncome - totalExpenses - totalInvestments;
  const savingsRate = totalIncome > 0 ? ((savings / totalIncome) * 100).toFixed(1) : 0;

  // Update DOM elements
  const totalBalanceEl = document.getElementById('totalBalance');
  const monthlyIncomeEl = document.getElementById('monthlyIncome');
  const monthlyExpensesEl = document.getElementById('monthlyExpenses');
  const savingsRateEl = document.getElementById('savingsRate');

  if (totalBalanceEl) totalBalanceEl.textContent = `₹${savings.toLocaleString()}`;
  if (monthlyIncomeEl) monthlyIncomeEl.textContent = `₹${totalIncome.toLocaleString()}`;
  if (monthlyExpensesEl) monthlyExpensesEl.textContent = `₹${totalExpenses.toLocaleString()}`;
  if (savingsRateEl) savingsRateEl.textContent = `${savingsRate}%`;
}

// Banking Terms Functions
function loadBankingTerms() {
  const termsContainer = document.getElementById('bankingTerms');
  if (!termsContainer) return;

  termsContainer.innerHTML = bankingTerms.map(term => `
    <div class="term-card">
      <div class="term-header">
        <div class="term-icon">
          <i class="${term.icon}"></i>
        </div>
        <div class="term-title">${term.term}</div>
        <span class="term-importance ${term.importance.toLowerCase()}">${term.importance}</span>
      </div>
      <div class="term-description">${term.description}</div>
    </div>
  `).join('');
}

// Budget Tips Functions
function loadBudgetTips() {
  const tipsContainer = document.getElementById('budgetTips');
  if (!tipsContainer) return;

  tipsContainer.innerHTML = budgetTips.map(tip => `
    <div class="tip-card">
      <div class="tip-header">
        <div class="tip-icon">
          <i class="${tip.icon}"></i>
        </div>
        <div class="tip-title">${tip.title}</div>
      </div>
      <div class="tip-description">${tip.description}</div>
      <div class="tip-tags">
        ${tip.tags.map(tag => `<span class="tip-tag">${tag}</span>`).join('')}
      </div>
    </div>
  `).join('');
}

// Quiz Functions
function initializeQuiz() {
  const quizContent = document.getElementById('quizContent');
  const nextBtn = document.getElementById('nextBtn');
  const prevBtn = document.getElementById('prevBtn');

  if (!quizContent) return;

  // Initialize filtered questions
  filteredQuizQuestions = [...quizQuestions];

  // Setup category filtering
  setupQuizCategoryFiltering();

  loadQuizQuestion();

  if (nextBtn) {
    nextBtn.addEventListener('click', nextQuestion);
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', previousQuestion);
  }
}

function setupQuizCategoryFiltering() {
  const categoryButtons = document.querySelectorAll('.quiz-category-btn');

  categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Remove active class from all buttons
      categoryButtons.forEach(btn => btn.classList.remove('active'));
      // Add active class to clicked button
      button.classList.add('active');

      // Update current category
      currentQuizCategory = button.dataset.category;

      // Filter questions based on category
      if (currentQuizCategory === 'all') {
        filteredQuizQuestions = [...quizQuestions];
      } else {
        filteredQuizQuestions = quizQuestions.filter(q => q.category === currentQuizCategory);
      }

      // Reset quiz state
      currentQuizQuestion = 0;
      quizAnswers = new Array(filteredQuizQuestions.length).fill(null);
      showQuizFeedback = false;

      // Reload question
      loadQuizQuestion();
    });
  });
}

function loadQuizQuestion() {
  const quizContent = document.getElementById('quizContent');
  const quizProgress = document.getElementById('quizProgress');
  const quizProgressText = document.getElementById('quizProgressText');
  const nextBtn = document.getElementById('nextBtn');
  const prevBtn = document.getElementById('prevBtn');
  const categoryBadge = document.getElementById('quizCategoryBadge');

  if (!quizContent) return;

  const question = filteredQuizQuestions[currentQuizQuestion];
  const progress = ((currentQuizQuestion + 1) / filteredQuizQuestions.length) * 100;

  // Update category badge
  if (categoryBadge) {
    categoryBadge.textContent = question.category.toUpperCase();
  }

  // Check if we should show feedback
  const selectedAnswer = quizAnswers[currentQuizQuestion];
  const correctAnswer = question.correct;
  const isCorrect = selectedAnswer === correctAnswer;

  quizContent.innerHTML = `
    <div class="question">
      <h4>${question.question}</h4>
      <div class="options">
        ${question.options.map((option, index) => {
    let optionClass = 'option';
    if (showQuizFeedback) {
      if (index === selectedAnswer && selectedAnswer !== correctAnswer) {
        optionClass += ' incorrect';
      }
    } else if (selectedAnswer === index) {
      optionClass += ' selected';
    }

    return `
            <label class="${optionClass}">
              <input type="radio" name="question${currentQuizQuestion}" value="${index}" 
                     ${selectedAnswer === index ? 'checked' : ''}>
              <span>${option}</span>
            </label>
          `;
  }).join('')}
      </div>
      ${showQuizFeedback ? `
        <div class="quiz-answer-feedback">
          ${!isCorrect ? `
            <div class="answer-box incorrect-answer">
              <h4>
                <i class="fas fa-times-circle"></i>
                Your Answer (Incorrect)
              </h4>
              <p>${question.options[selectedAnswer]}</p>
            </div>
          ` : ''}
          
          <div class="answer-box correct-answer">
            <h4>
              <i class="fas fa-check-circle"></i>
              ${isCorrect ? 'Your Answer (Correct)' : 'Correct Answer'}
            </h4>
            <p>${question.options[correctAnswer]}</p>
          </div>
          
          <div class="quiz-explanation">
            <h4>
              <i class="fas fa-lightbulb"></i>
              Explanation
            </h4>
            <p>${question.explanation}</p>
          </div>
        </div>
      ` : ''}
    </div>
  `;

  // Update progress
  if (quizProgress) quizProgress.style.width = `${progress}%`;
  if (quizProgressText) quizProgressText.textContent = `Question ${currentQuizQuestion + 1} of ${filteredQuizQuestions.length}`;

  // Update buttons
  if (prevBtn) prevBtn.disabled = currentQuizQuestion === 0;
  if (nextBtn) {
    if (showQuizFeedback) {
      nextBtn.textContent = currentQuizQuestion === filteredQuizQuestions.length - 1 ? 'Finish Quiz' : 'Next Question';
    } else {
      nextBtn.textContent = selectedAnswer !== null ? 'Check Answer' : 'Select an Answer';
    }
  }

  // Add event listeners to options (always allow selection)
  const options = quizContent.querySelectorAll('.option');
  options.forEach((option, index) => {
    option.addEventListener('click', () => selectAnswer(index));
  });
}

function selectAnswer(answerIndex) {
  quizAnswers[currentQuizQuestion] = answerIndex;

  // If we're in feedback mode and user changes answer, hide feedback
  if (showQuizFeedback) {
    showQuizFeedback = false;
  }

  loadQuizQuestion();
}

function nextQuestion() {
  const selectedAnswer = quizAnswers[currentQuizQuestion];

  if (!showQuizFeedback) {
    // Check if an answer is selected
    if (selectedAnswer === null) {
      alert('Please select an answer before proceeding.');
      return;
    }

    // Show feedback first
    showQuizFeedback = true;
    loadQuizQuestion();
  } else {
    // Move to next question
    showQuizFeedback = false;
    if (currentQuizQuestion < filteredQuizQuestions.length - 1) {
      currentQuizQuestion++;
      // Clear the answer for the new question to start fresh
      clearCurrentAnswer();
      loadQuizQuestion();
    } else {
      showQuizResults();
    }
  }
}

function previousQuestion() {
  if (currentQuizQuestion > 0) {
    currentQuizQuestion--;
    // Reset feedback state and clear answer when moving to previous question
    showQuizFeedback = false;
    clearCurrentAnswer();
    loadQuizQuestion();
  }
}

function clearCurrentAnswer() {
  // Clear the answer for the current question to start fresh
  quizAnswers[currentQuizQuestion] = null;
}

function showQuizResults() {
  const quizContent = document.getElementById('quizContent');
  const quizActions = document.querySelector('.quiz-actions');

  let correctAnswers = 0;
  quizAnswers.forEach((answer, index) => {
    if (answer === filteredQuizQuestions[index].correct) {
      correctAnswers++;
    }
  });

  const percentage = Math.round((correctAnswers / filteredQuizQuestions.length) * 100);
  const score = getScoreMessage(percentage);

  quizContent.innerHTML = `
    <div class="quiz-results">
      <div class="result-icon">
        <i class="fas fa-${percentage >= 70 ? 'trophy' : 'graduation-cap'}"></i>
      </div>
      <h3>Quiz Complete!</h3>
      <div class="score-display">
        <span class="score-number">${percentage}%</span>
        <span class="score-text">${correctAnswers} out of ${filteredQuizQuestions.length} correct</span>
      </div>
      <div class="score-message">${score.message}</div>
      <div class="recommendations">
        <h4>Recommendations:</h4>
        <ul>
          ${score.recommendations.map(rec => `<li>${rec}</li>`).join('')}
        </ul>
      </div>
    </div>
  `;

  if (quizActions) {
    quizActions.innerHTML = `
      <button class="btn-primary" onclick="restartQuiz()">
        <i class="fas fa-redo"></i>
        Retake Quiz
      </button>
    `;
  }
}

function getScoreMessage(percentage) {
  if (percentage >= 90) {
    return {
      message: "Excellent! You have strong financial knowledge.",
      recommendations: [
        "Consider advanced investment strategies",
        "Help others learn about finance",
        "Stay updated with financial news"
      ]
    };
  } else if (percentage >= 70) {
    return {
      message: "Good job! You have decent financial knowledge.",
      recommendations: [
        "Review the banking terms section",
        "Practice with more quizzes",
        "Read financial blogs and articles"
      ]
    };
  } else {
    return {
      message: "Keep learning! Financial literacy is a journey.",
      recommendations: [
        "Start with basic banking terms",
        "Read the learning section thoroughly",
        "Take this quiz again after studying"
      ]
    };
  }
}

function restartQuiz() {
  currentQuizQuestion = 0;
  quizAnswers = new Array(filteredQuizQuestions.length).fill(null);
  showQuizFeedback = false;
  loadQuizQuestion();

  const quizActions = document.querySelector('.quiz-actions');
  if (quizActions) {
    quizActions.innerHTML = `
      <button class="btn-secondary" id="prevBtn" disabled>Previous</button>
      <button class="btn-primary" id="nextBtn">Check Answer</button>
    `;

    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');

    if (nextBtn) nextBtn.addEventListener('click', nextQuestion);
    if (prevBtn) prevBtn.addEventListener('click', previousQuestion);
  }
}

// Chatbot Functions
function setupChatbot() {
  const chatInput = document.getElementById('chatInput');
  const sendBtn = document.getElementById('sendBtn');

  if (!chatInput || !sendBtn) return;

  sendBtn.addEventListener('click', sendMessage);
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  });
}

async function sendMessage() {
  const chatInput = document.getElementById('chatInput');
  const messagesContainer = document.getElementById('chatbotMessages');
  const sendBtn = document.getElementById('sendBtn');

  if (!chatInput || !messagesContainer) return;

  const message = chatInput.value.trim();
  if (!message) return;

  // Add user message
  addMessage(message, 'user');
  chatInput.value = '';

  // Disable send button and show loading
  sendBtn.disabled = true;
  sendBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';

  try {
    // Show typing indicator
    addTypingIndicator();

    // Get response from Gemini API
    const response = await getGeminiResponse(message);

    // Remove typing indicator
    removeTypingIndicator();

    addMessage(response, 'bot');
  } catch (error) {
    console.error('Error getting response:', error);
    removeTypingIndicator();
    addMessage("I'm sorry, I'm having trouble connecting right now. Please try again later.", 'bot');
  } finally {
    // Re-enable send button
    sendBtn.disabled = false;
    sendBtn.innerHTML = '<i class="fas fa-paper-plane"></i>';
  }
}

function addMessage(content, sender) {
  const messagesContainer = document.getElementById('chatbotMessages');
  if (!messagesContainer) return;

  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${sender}-message`;

  const now = new Date();
  const timeString = now.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit'
  });

  messageDiv.innerHTML = `
    <div class="message-content">${content}</div>
    <div class="message-time">${timeString}</div>
  `;

  messagesContainer.appendChild(messageDiv);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function addTypingIndicator() {
  const messagesContainer = document.getElementById('chatbotMessages');
  if (!messagesContainer) return;

  const typingDiv = document.createElement('div');
  typingDiv.className = 'message bot-message typing-indicator';
  typingDiv.id = 'typingIndicator';

  typingDiv.innerHTML = `
    <div class="message-content">
      <div class="typing-dots">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <span class="typing-text">FinWise is thinking...</span>
    </div>
  `;

  messagesContainer.appendChild(typingDiv);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function removeTypingIndicator() {
  const typingIndicator = document.getElementById('typingIndicator');
  if (typingIndicator) {
    typingIndicator.remove();
  }
}

function formatStructuredResponse(text) {
  // Ensure proper line breaks and formatting
  let formattedText = text
    // Fix bullet points
    .replace(/\n• /g, '\n• ')
    .replace(/\n- /g, '\n• ')
    .replace(/\n\* /g, '\n• ')
    // Fix numbered lists
    .replace(/\n(\d+)\. /g, '\n$1. ')
    // Ensure proper spacing around emojis
    .replace(/([💡📊⚠️✅])([A-Za-z])/g, '$1 $2')
    // Fix section headers
    .replace(/\n([💡📊⚠️✅][^:]+:)/g, '\n\n$1')
    // Clean up multiple line breaks
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  // Add default emoji if none present
  if (!formattedText.includes('💡') && !formattedText.includes('📊') &&
    !formattedText.includes('⚠️') && !formattedText.includes('✅')) {
    formattedText = '💡 ' + formattedText;
  }

  return formattedText;
}

// Gemini API Integration
async function getGeminiResponse(userMessage) {
  //   const API_KEY = 'AIzaSyBMf5MtREf6HfVt1_HydtxNZsWS6YAm5xg';
  const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

  // Rate limiting: Max 10 calls per minute
  const now = Date.now();
  if (now - lastApiCall < 6000) { // 6 seconds between calls
    apiCallCount++;
    if (apiCallCount > 10) {
      return "I'm getting too many requests right now. Please wait a moment before asking another question.";
    }
  } else {
    apiCallCount = 0;
  }
  lastApiCall = now;

  // Enhanced financial context for structured responses
  const systemPrompt = `You are FinWise, an expert financial assistant for young professionals and students in India. 
  
  Your expertise includes:
  - Indian banking system (SBI, HDFC, ICICI, etc.)
  - Banking terms: CIBIL, MAB, EMI, UPI, NEFT, RTGS, GST, PAN, Aadhaar
  - Investment options: SIP, mutual funds, FDs, PPF, ELSS, NPS
  - Loan products: personal loans, home loans, education loans, credit cards
  - Financial planning: budgeting, emergency funds, insurance, tax planning
  - Indian regulations: RBI guidelines, SEBI rules, income tax laws
  
  CRITICAL RESPONSE FORMATTING RULES:
  1. ALWAYS structure responses with clear headings and sections
  2. Use emojis to categorize information: 💡 Key Points, 📊 Numbers/Stats, ⚠️ Important, ✅ Action Items
  3. Format responses like this:
     - Start with a brief 1-2 sentence summary
     - Use "💡 Key Points:" followed by bullet points
     - Use "📊 Quick Facts:" for numbers and statistics
     - Use "✅ Action Steps:" for specific things to do
     - Use "⚠️ Important:" for warnings or critical info
  4. Use bullet points (•) and numbered lists (1. 2. 3.) liberally
  5. Keep each section concise (2-3 points max)
  6. Use Indian currency (₹) and local examples
  7. Be encouraging and supportive
  8. If asked about non-financial topics, politely redirect to financial advice
  
  Current date: ${new Date().toLocaleDateString('en-IN')}
  Target audience: Young professionals (22-35 years) and students in India`;

  try {
    const response = await fetch(`${API_URL}?key=${API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `${systemPrompt}\n\nUser question: ${userMessage}`
          }]
        }],
        generationConfig: {
          temperature: 0.6, // Slightly lower for more consistent responses
          topK: 32, // Reduced for more focused responses
          topP: 0.9, // Slightly reduced for better quality
          maxOutputTokens: 250, // Reduced for more concise responses
          candidateCount: 1
        },
        safetySettings: [
          {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_HATE_SPEECH",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_DANGEROUS_CONTENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          }
        ]
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('API Error Response:', errorText);
      throw new Error(`API request failed: ${response.status} - ${errorText}`);
    }

    const data = await response.json();

    if (data.candidates && data.candidates[0] && data.candidates[0].content) {
      let responseText = data.candidates[0].content.parts[0].text;

      // Clean up response text
      responseText = responseText.trim();

      // Enhance structured formatting
      responseText = formatStructuredResponse(responseText);

      return responseText;
    } else {
      throw new Error('Invalid response format from Gemini API');
    }
  } catch (error) {
    console.error('Gemini API Error:', error);

    // Enhanced error handling with specific messages
    if (error.message.includes('API request failed: 400')) {
      return "I'm having trouble understanding your question. Could you please rephrase it or ask about banking, budgeting, investments, or loans?";
    } else if (error.message.includes('API request failed: 403')) {
      return "I'm currently unable to access my AI assistant. Please try again in a few moments, or ask me about basic financial topics.";
    } else if (error.message.includes('API request failed: 429')) {
      return "I'm getting too many requests right now. Please wait a moment and try again.";
    } else {
      // Fallback to local responses if API fails
      return getFallbackResponse(userMessage);
    }
  }
}

// Fallback responses when Gemini API is not available
function getFallbackResponse(userMessage) {
  const message = userMessage.toLowerCase();

  // Banking terms responses
  if (message.includes('cibil') || message.includes('credit score')) {
    return `💡 **CIBIL Score Guide**

📊 **Quick Facts:**
• Range: 300-900
• Good score: Above 750
• Check free once a year

✅ **Action Steps:**
1. Pay all EMIs on time
2. Keep credit utilization below 30%
3. Don't apply for multiple loans at once
4. Check your score regularly

⚠️ **Important:** A good CIBIL score helps you get better loan terms and lower interest rates.`;
  }

  if (message.includes('mab') || message.includes('minimum balance')) {
    return `💡 **MAB (Minimum Average Balance)**

📊 **Quick Facts:**
• Required in savings accounts
• Varies by bank: ₹1,000-₹10,000
• Penalty if not maintained

✅ **Action Steps:**
1. Check your bank's MAB requirement
2. Set up low balance alerts
3. Consider zero-balance accounts
4. Keep emergency fund above MAB level

⚠️ **Important:** Always maintain MAB to avoid penalty charges.`;
  }

  if (message.includes('emi')) {
    return `💡 **EMI (Equated Monthly Installment)**

📊 **Quick Facts:**
• Fixed monthly payment for loans
• Includes principal + interest
• Should be <40% of income

✅ **Action Steps:**
1. Use EMI calculators before taking loans
2. Compare rates from multiple lenders
3. Consider prepayment to save interest
4. Ensure EMI fits your budget

⚠️ **Important:** Always calculate total cost before borrowing.`;
  }

  if (message.includes('sip')) {
    return `💡 **SIP (Systematic Investment Plan)**

📊 **Quick Facts:**
• Regular mutual fund investment
• Start with ₹500-1000
• Rupee cost averaging benefit

✅ **Action Steps:**
1. Choose funds based on risk appetite
2. Set up automatic monthly transfers
3. Review and rebalance annually
4. Start small and increase gradually

⚠️ **Important:** SIPs help build wealth over time through disciplined investing.`;
  }

  if (message.includes('budget') || message.includes('saving')) {
    return `💡 **Smart Budgeting Tips**

📊 **50-30-20 Rule:**
• 50% for needs (rent, food, bills)
• 30% for wants (entertainment, shopping)
• 20% for savings and investments

✅ **Action Steps:**
1. Track all expenses for a month
2. Set up automatic savings transfers
3. Build 3-6 months emergency fund
4. Review budget weekly

⚠️ **Important:** Start with small changes and build good habits gradually.`;
  }

  if (message.includes('loan') || message.includes('debt')) {
    return `💡 **Smart Loan Management**

⚠️ **Important Warnings:**
• Avoid instant loan apps (high interest)
• Don't take loans for wants
• Read all terms carefully

✅ **Action Steps:**
1. Check your CIBIL score first
2. Compare rates from multiple lenders
3. Ensure EMI <40% of income
4. Consider if you really need it

📊 **Quick Facts:** Personal loans from apps often have 24-36% interest rates.`;
  }

  if (message.includes('investment') || message.includes('invest')) {
    return `💡 **Investment Basics for Beginners**

📊 **Safe Options:**
• Fixed Deposits (guaranteed returns)
• SIP in mutual funds
• PPF (tax benefits)

✅ **Action Steps:**
1. Build emergency fund first
2. Start with small amounts
3. Don't invest in unknown products
4. Consider your risk tolerance

⚠️ **Important:** Never invest money you can't afford to lose.`;
  }

  // Default responses
  const defaultResponses = [
    `💡 **Welcome to FinWise!**

I can help you with:
• Banking terms (CIBIL, MAB, EMI)
• Budgeting and saving strategies
• Investment basics (SIP, mutual funds)
• Loan management and planning

What would you like to know about?`,

    `💡 **Financial Guidance Available**

Ask me about:
• CIBIL scores and credit history
• EMIs and loan calculations
• SIP investments and mutual funds
• Budgeting tips and strategies

How can I help you today?`
  ];

  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

// Chart Functions
function setupCharts() {
  setupExpenseChart();
  setupTrendChart();
}

function setupExpenseChart() {
  const ctx = document.getElementById('expenseChart');
  if (!ctx) return;

  updateExpenseChart();
}

function updateExpenseChart() {
  const ctx = document.getElementById('expenseChart');
  if (!ctx) return;

  // Calculate expense data based on current period
  const expenseData = calculateExpenseData(currentExpensePeriod);

  if (expenseChart) {
    expenseChart.destroy();
  }

  expenseChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: Object.keys(expenseData),
      datasets: [{
        data: Object.values(expenseData),
        backgroundColor: [
          '#6366f1',
          '#8b5cf6',
          '#10b981',
          '#f59e0b',
          '#ef4444',
          '#06b6d4',
          '#84cc16',
          '#f97316',
          '#6b7280'
        ],
        borderWidth: 0,
        hoverOffset: 10
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: '#ffffff',
            padding: 20,
            usePointStyle: true,
            font: {
              size: 12
            }
          }
        },
        tooltip: {
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          titleColor: '#ffffff',
          bodyColor: '#ffffff',
          borderColor: 'rgba(255, 255, 255, 0.1)',
          borderWidth: 1,
          cornerRadius: 8,
          displayColors: true,
          callbacks: {
            label: function (context) {
              const label = context.label || '';
              const value = context.parsed;
              const total = context.dataset.data.reduce((a, b) => a + b, 0);
              const percentage = ((value / total) * 100).toFixed(1);
              return `${label}: ₹${value.toLocaleString()} (${percentage}%)`;
            }
          }
        }
      },
      interaction: {
        intersect: false,
        mode: 'index'
      }
    }
  });
}

function calculateExpenseData(period) {
  const now = new Date();
  let filteredTransactions = [];

  switch (period) {
    case 'day':
      const today = now.toISOString().split('T')[0];
      filteredTransactions = allTransactions.filter(t => t.date === today && t.type === 'expense');
      break;
    case 'week':
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      filteredTransactions = allTransactions.filter(t =>
        new Date(t.date) >= weekAgo && t.type === 'expense'
      );
      break;
    case 'month':
    default:
      const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      filteredTransactions = allTransactions.filter(t =>
        new Date(t.date) >= monthAgo && t.type === 'expense'
      );
      break;
  }

  // Group by category
  const categoryTotals = {};
  filteredTransactions.forEach(transaction => {
    const category = transaction.category;
    const amount = Math.abs(transaction.amount);
    categoryTotals[category] = (categoryTotals[category] || 0) + amount;
  });

  // Sort by amount and return top categories
  return Object.entries(categoryTotals)
    .sort(([, a], [, b]) => b - a)
    .reduce((obj, [key, value]) => {
      obj[key] = value;
      return obj;
    }, {});
}

function setupTrendChart() {
  const ctx = document.getElementById('trendChart');
  if (!ctx) return;

  updateTrendChart();
}

function updateTrendChart() {
  const ctx = document.getElementById('trendChart');
  if (!ctx) return;

  const trendData = calculateTrendData(currentTrendPeriod);

  if (trendChart) {
    trendChart.destroy();
  }

  trendChart = new Chart(ctx, {
    type: 'line',
    data: trendData,
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: {
            color: '#ffffff',
            font: {
              size: 12
            }
          }
        },
        tooltip: {
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          titleColor: '#ffffff',
          bodyColor: '#ffffff',
          borderColor: 'rgba(255, 255, 255, 0.1)',
          borderWidth: 1,
          cornerRadius: 8,
          callbacks: {
            label: function (context) {
              const label = context.dataset.label || '';
              const value = context.parsed.y;
              return `${label}: ₹${value.toLocaleString()}`;
            }
          }
        }
      },
      scales: {
        x: {
          ticks: {
            color: '#b0b0b0',
            font: {
              size: 11
            }
          },
          grid: {
            color: 'rgba(255, 255, 255, 0.1)'
          }
        },
        y: {
          ticks: {
            color: '#b0b0b0',
            font: {
              size: 11
            },
            callback: function (value) {
              return '₹' + value.toLocaleString();
            }
          },
          grid: {
            color: 'rgba(255, 255, 255, 0.1)'
          }
        }
      },
      interaction: {
        intersect: false,
        mode: 'index'
      }
    }
  });
}

function calculateTrendData(period) {
  const now = new Date();
  let labels = [];
  let incomeData = [];
  let expenseData = [];

  if (period === 'week') {
    // Last 7 days
    for (let i = 6; i >= 0; i--) {
      const date = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const dateStr = date.toISOString().split('T')[0];
      const dayName = date.toLocaleDateString('en-IN', { weekday: 'short' });

      labels.push(dayName);

      const dayIncome = allTransactions
        .filter(t => t.date === dateStr && t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);

      const dayExpense = Math.abs(allTransactions
        .filter(t => t.date === dateStr && t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0));

      incomeData.push(dayIncome);
      expenseData.push(dayExpense);
    }
  } else {
    // Last 4 months (using our historical data)
    const months = [
      { year: 2024, month: 9, name: 'Oct' }, // October 2024
      { year: 2024, month: 10, name: 'Nov' }, // November 2024
      { year: 2024, month: 11, name: 'Dec' }, // December 2024
      { year: 2025, month: 0, name: 'Jan' }  // January 2025
    ];

    months.forEach(monthInfo => {
      labels.push(monthInfo.name);

      const monthIncome = allTransactions
        .filter(t => {
          const transactionDate = new Date(t.date);
          return transactionDate.getMonth() === monthInfo.month &&
            transactionDate.getFullYear() === monthInfo.year &&
            t.type === 'income';
        })
        .reduce((sum, t) => sum + t.amount, 0);

      const monthExpense = Math.abs(allTransactions
        .filter(t => {
          const transactionDate = new Date(t.date);
          return transactionDate.getMonth() === monthInfo.month &&
            transactionDate.getFullYear() === monthInfo.year &&
            t.type === 'expense';
        })
        .reduce((sum, t) => sum + t.amount, 0));

      incomeData.push(monthIncome);
      expenseData.push(monthExpense);
    });
  }

  return {
    labels: labels,
    datasets: [{
      label: 'Income',
      data: incomeData,
      borderColor: '#10b981',
      backgroundColor: 'rgba(16, 185, 129, 0.1)',
      tension: 0.4,
      fill: true,
      pointBackgroundColor: '#10b981',
      pointBorderColor: '#ffffff',
      pointBorderWidth: 2,
      pointRadius: 5,
      pointHoverRadius: 7
    }, {
      label: 'Expenses',
      data: expenseData,
      borderColor: '#ef4444',
      backgroundColor: 'rgba(239, 68, 68, 0.1)',
      tension: 0.4,
      fill: true,
      pointBackgroundColor: '#ef4444',
      pointBorderColor: '#ffffff',
      pointBorderWidth: 2,
      pointRadius: 5,
      pointHoverRadius: 7
    }]
  };
}

// Utility Functions
function showDashboard() {
  showSection('dashboard');
  updateActiveNav('dashboard');
}

function showLearning() {
  showSection('learn');
  updateActiveNav('learn');
}

function updateActiveNav(sectionId) {
  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${sectionId}`) {
      link.classList.add('active');
    }
  });
}

// Smart Spending Alerts (Simulation)
function checkSpendingAlerts() {
  const monthlyExpenses = 19570;
  const monthlyIncome = 45000;
  const spendingRatio = monthlyExpenses / monthlyIncome;

  if (spendingRatio > 0.8) {
    showAlert("High spending alert! You're spending more than 80% of your income. Consider reviewing your expenses.", 'warning');
  } else if (spendingRatio > 0.6) {
    showAlert("Moderate spending alert. You're spending 60-80% of your income. Monitor your expenses closely.", 'info');
  }
}

function showAlert(message, type) {
  // Create alert element
  const alert = document.createElement('div');
  alert.className = `alert alert-${type}`;
  alert.innerHTML = `
    <i class="fas fa-${type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
    <span>${message}</span>
    <button onclick="this.parentElement.remove()">×</button>
  `;

  // Add to page
  document.body.appendChild(alert);

  // Auto remove after 5 seconds
  setTimeout(() => {
    if (alert.parentElement) {
      alert.remove();
    }
  }, 5000);
}

// Initialize spending alerts
setTimeout(checkSpendingAlerts, 2000);

// Add CSS for alerts
const alertStyles = `
  .alert {
    position: fixed;
    top: 90px;
    right: 20px;
    background: var(--glass-bg);
    backdrop-filter: blur(20px);
    border: 1px solid var(--glass-border);
    border-radius: var(--radius-md);
    padding: var(--spacing-md);
    color: var(--text-primary);
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
    z-index: 1000;
    animation: slideIn 0.3s ease;
    max-width: 400px;
  }
  
  .alert-warning {
    border-left: 4px solid var(--accent-warning);
  }
  
  .alert-info {
    border-left: 4px solid var(--accent-primary);
  }
  
  .alert button {
    background: none;
    border: none;
    color: var(--text-muted);
    cursor: pointer;
    font-size: 1.2rem;
    margin-left: auto;
  }
  
  @keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
`;

// Inject alert styles
const styleSheet = document.createElement('style');
styleSheet.textContent = alertStyles;
document.head.appendChild(styleSheet);

// Chart Controls Functions
function setupChartControls() {
  // Expense chart controls
  const expenseControls = document.querySelectorAll('[data-period]');
  expenseControls.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      expenseControls.forEach(b => b.classList.remove('active'));
      // Add active class to clicked button
      btn.classList.add('active');
      // Update current period and refresh chart
      currentExpensePeriod = btn.getAttribute('data-period');
      updateExpenseChart();
    });
  });

  // Trend chart controls
  const trendControls = document.querySelectorAll('[data-trend]');
  trendControls.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      trendControls.forEach(b => b.classList.remove('active'));
      // Add active class to clicked button
      btn.classList.add('active');
      // Update current period and refresh chart
      currentTrendPeriod = btn.getAttribute('data-trend');
      updateTrendChart();
    });
  });
}

// Data Entry Functions
function setupDataEntry() {
  const toggleBtn = document.getElementById('toggleDataEntry');
  const form = document.getElementById('dataEntryForm');
  const transactionForm = document.getElementById('transactionForm');
  const clearBtn = document.getElementById('clearForm');

  if (!toggleBtn || !form || !transactionForm || !clearBtn) return;

  // Toggle form visibility
  toggleBtn.addEventListener('click', () => {
    const isVisible = form.style.display !== 'none';
    form.style.display = isVisible ? 'none' : 'block';
    toggleBtn.innerHTML = isVisible ?
      '<i class="fas fa-chevron-down"></i> Toggle Form' :
      '<i class="fas fa-chevron-up"></i> Hide Form';
  });

  // Set default date to today
  const dateInput = document.getElementById('transactionDate');
  const timeInput = document.getElementById('transactionTime');
  if (dateInput) {
    dateInput.value = new Date().toISOString().split('T')[0];
  }
  if (timeInput) {
    const now = new Date();
    timeInput.value = now.toTimeString().slice(0, 5);
  }

  // Form submission
  transactionForm.addEventListener('submit', (e) => {
    e.preventDefault();
    addNewTransaction();
  });

  // Clear form
  clearBtn.addEventListener('click', () => {
    transactionForm.reset();
    if (dateInput) {
      dateInput.value = new Date().toISOString().split('T')[0];
    }
    if (timeInput) {
      const now = new Date();
      timeInput.value = now.toTimeString().slice(0, 5);
    }
  });
}

function addNewTransaction() {
  const type = document.getElementById('transactionType').value;
  const amount = parseFloat(document.getElementById('transactionAmount').value);
  const description = document.getElementById('transactionDescription').value;
  const category = document.getElementById('transactionCategory').value;
  const date = document.getElementById('transactionDate').value;
  const time = document.getElementById('transactionTime').value;

  if (!amount || !description || !category || !date || !time) {
    showAlert('Please fill in all fields', 'warning');
    return;
  }

  // Create new transaction
  const newTransaction = {
    id: Date.now(), // Simple ID generation
    description: description,
    amount: type === 'income' ? amount : -amount,
    type: type,
    category: category,
    date: date,
    time: time,
    icon: getCategoryIcon(category)
  };

  // Add to transactions array
  allTransactions.push(newTransaction);

  // Update dashboard
  loadTransactions();
  updateFinancialOverview();
  updateExpenseChart();
  updateTrendChart();

  // Show success message
  showAlert('Transaction added successfully!', 'success');

  // Clear form
  document.getElementById('transactionForm').reset();
  const dateInput = document.getElementById('transactionDate');
  const timeInput = document.getElementById('transactionTime');
  if (dateInput) {
    dateInput.value = new Date().toISOString().split('T')[0];
  }
  if (timeInput) {
    const now = new Date();
    timeInput.value = now.toTimeString().slice(0, 5);
  }
}

function getCategoryIcon(category) {
  const icons = {
    'Food': 'fas fa-utensils',
    'Transport': 'fas fa-car',
    'Entertainment': 'fas fa-tv',
    'Shopping': 'fas fa-shopping-bag',
    'Bills': 'fas fa-bolt',
    'Housing': 'fas fa-home',
    'Salary': 'fas fa-arrow-up',
    'Investment': 'fas fa-chart-line',
    'Others': 'fas fa-ellipsis-h'
  };
  return icons[category] || 'fas fa-ellipsis-h';
}

// Update showAlert function to support success type
function showAlert(message, type) {
  // Create alert element
  const alert = document.createElement('div');
  alert.className = `alert alert-${type}`;
  alert.innerHTML = `
    <i class="fas fa-${type === 'warning' ? 'exclamation-triangle' : type === 'success' ? 'check-circle' : 'info-circle'}"></i>
    <span>${message}</span>
    <button onclick="this.parentElement.remove()">×</button>
  `;

  // Add to page
  document.body.appendChild(alert);

  // Auto remove after 5 seconds
  setTimeout(() => {
    if (alert.parentElement) {
      alert.remove();
    }
  }, 5000);
}

// Transaction Filter Functions
function setupTransactionFilters() {
  const filterSelect = document.getElementById('transactionFilter');
  if (!filterSelect) return;

  filterSelect.addEventListener('change', (e) => {
    loadTransactions(e.target.value);
  });
}

// Modal Functions
function setupModal() {
  const modal = document.getElementById('transactionsModal');
  const viewAllBtn = document.getElementById('viewAllTransactions');
  const closeBtn = document.getElementById('closeModal');
  const clearFiltersBtn = document.getElementById('clearFilters');

  if (!modal || !viewAllBtn || !closeBtn) return;

  // Open modal
  viewAllBtn.addEventListener('click', () => {
    modal.style.display = 'block';
    loadModalTransactions();
  });

  // Close modal
  closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
  });

  // Close modal when clicking outside
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  });

  // Clear filters
  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener('click', () => {
      document.getElementById('modalMonthFilter').value = 'all';
      document.getElementById('modalCategoryFilter').value = 'all';
      document.getElementById('modalTypeFilter').value = 'all';
      loadModalTransactions();
    });
  }

  // Setup modal filters
  const modalFilters = ['modalMonthFilter', 'modalCategoryFilter', 'modalTypeFilter'];
  modalFilters.forEach(filterId => {
    const filter = document.getElementById(filterId);
    if (filter) {
      filter.addEventListener('change', loadModalTransactions);
    }
  });
}

function loadModalTransactions() {
  const modalList = document.getElementById('modalTransactionsList');
  const totalCountEl = document.getElementById('totalTransactionsCount');
  const totalAmountEl = document.getElementById('totalTransactionsAmount');

  if (!modalList) return;

  // Get filter values
  const monthFilter = document.getElementById('modalMonthFilter').value;
  const categoryFilter = document.getElementById('modalCategoryFilter').value;
  const typeFilter = document.getElementById('modalTypeFilter').value;

  // Filter transactions
  let filteredTransactions = [...allTransactions];

  if (monthFilter !== 'all') {
    filteredTransactions = filteredTransactions.filter(t => t.date.startsWith(monthFilter));
  }

  if (categoryFilter !== 'all') {
    filteredTransactions = filteredTransactions.filter(t => t.category === categoryFilter);
  }

  if (typeFilter !== 'all') {
    filteredTransactions = filteredTransactions.filter(t => t.type === typeFilter);
  }

  // Sort by date (newest first)
  filteredTransactions.sort((a, b) => new Date(b.date + ' ' + b.time) - new Date(a.date + ' ' + a.time));

  // Calculate totals
  const totalCount = filteredTransactions.length;
  const totalAmount = filteredTransactions.reduce((sum, t) => sum + t.amount, 0);

  // Update summary
  if (totalCountEl) totalCountEl.textContent = totalCount;
  if (totalAmountEl) {
    totalAmountEl.textContent = `₹${Math.abs(totalAmount).toLocaleString()}`;
    totalAmountEl.className = `summary-value ${totalAmount >= 0 ? 'positive' : 'negative'}`;
  }

  // Render transactions
  modalList.innerHTML = filteredTransactions.map(transaction => `
    <div class="modal-transaction-item">
      <div class="modal-transaction-info">
        <div class="modal-transaction-icon" style="background: ${getCategoryColor(transaction.category)}">
          <i class="${transaction.icon}"></i>
        </div>
        <div class="modal-transaction-details">
          <h4>${transaction.description}</h4>
          <p>${transaction.category} • ${transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}</p>
        </div>
      </div>
      <div class="modal-transaction-meta">
        <div class="modal-transaction-amount ${transaction.amount > 0 ? 'positive' : 'negative'}">
          ${transaction.amount > 0 ? '+' : ''}₹${Math.abs(transaction.amount).toLocaleString()}
        </div>
        <div class="modal-transaction-date">
          ${formatDate(transaction.date)} ${transaction.time || ''}
        </div>
      </div>
    </div>
  `).join('');
}

// Swipe Cards Functions
function setupSwipeCards() {
  // Initialize filtered cards
  filteredCards = [...learningCards];

  // Setup category buttons
  setupCategoryButtons();

  // Setup navigation buttons
  setupCardNavigation();

  // Setup touch/swipe events
  setupTouchEvents();

  // Render initial cards
  renderCards();
  updateCardIndicators();
  updateCardProgress();
}

function setupCategoryButtons() {
  const categoryButtons = document.querySelectorAll('.category-btn');

  categoryButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      categoryButtons.forEach(b => b.classList.remove('active'));
      // Add active class to clicked button
      btn.classList.add('active');

      // Filter cards based on category
      const category = btn.getAttribute('data-category');
      currentCategory = category;

      if (category === 'all') {
        filteredCards = [...learningCards];
      } else {
        filteredCards = learningCards.filter(card => card.category === category);
      }

      // Reset to first card
      currentCardIndex = 0;
      renderCards();
      updateCardIndicators();
      updateCardProgress();
    });
  });
}

function setupCardNavigation() {
  const prevBtn = document.getElementById('prevCard');
  const nextBtn = document.getElementById('nextCard');
  const indicators = document.getElementById('cardIndicators');

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentCardIndex > 0) {
        currentCardIndex--;
        renderCards();
        updateCardIndicators();
        updateCardProgress();
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (currentCardIndex < filteredCards.length - 1) {
        currentCardIndex++;
        renderCards();
        updateCardIndicators();
        updateCardProgress();
      }
    });
  }

  // Setup indicator clicks
  if (indicators) {
    indicators.addEventListener('click', (e) => {
      if (e.target.classList.contains('indicator')) {
        const index = Array.from(indicators.children).indexOf(e.target);
        currentCardIndex = index;
        renderCards();
        updateCardIndicators();
        updateCardProgress();
      }
    });
  }
}

function setupTouchEvents() {
  const cardsWrapper = document.getElementById('cardsWrapper');
  if (!cardsWrapper) return;

  let startX = 0;
  let startY = 0;
  let isDragging = false;

  cardsWrapper.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    isDragging = true;
  });

  cardsWrapper.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    e.preventDefault();
  });

  cardsWrapper.addEventListener('touchend', (e) => {
    if (!isDragging) return;

    const endX = e.changedTouches[0].clientX;
    const endY = e.changedTouches[0].clientY;
    const diffX = startX - endX;
    const diffY = startY - endY;

    // Only handle horizontal swipes
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
      if (diffX > 0) {
        // Swipe left - next card
        if (currentCardIndex < filteredCards.length - 1) {
          currentCardIndex++;
          renderCards();
          updateCardIndicators();
          updateCardProgress();
        }
      } else {
        // Swipe right - previous card
        if (currentCardIndex > 0) {
          currentCardIndex--;
          renderCards();
          updateCardIndicators();
          updateCardProgress();
        }
      }
    }

    isDragging = false;
  });
}

function renderCards() {
  const cardsWrapper = document.getElementById('cardsWrapper');
  if (!cardsWrapper) return;

  cardsWrapper.innerHTML = '';

  filteredCards.forEach((card, index) => {
    const cardElement = createCardElement(card, index);
    cardsWrapper.appendChild(cardElement);
  });

  // Update navigation buttons
  updateNavigationButtons();
}

function createCardElement(card, index) {
  const cardDiv = document.createElement('div');
  cardDiv.className = 'learning-card';

  if (index === currentCardIndex) {
    cardDiv.classList.add('active');
  } else if (index < currentCardIndex) {
    cardDiv.classList.add('prev');
  } else {
    cardDiv.classList.add('next');
  }

  const importanceClass = `importance-${card.importance}`;
  const importanceText = card.importance === 'critical' ? 'Critical' :
    card.importance === 'high' ? 'High' : 'Medium';

  cardDiv.innerHTML = `
    <div class="card-category">${card.category.toUpperCase()}</div>
    <div class="card-icon">
      <i class="${card.icon}"></i>
    </div>
    <h3 class="card-title">${card.title}</h3>
    <p class="card-description">${card.description}</p>
    
    <div class="card-tips">
      <h4><i class="fas fa-lightbulb"></i> Key Tips</h4>
      <ul>
        ${card.tips.map(tip => `<li>${tip}</li>`).join('')}
      </ul>
    </div>
    
    <div class="card-importance">
      <span>Importance:</span>
      <span class="importance-badge ${importanceClass}">${importanceText}</span>
    </div>
  `;

  return cardDiv;
}

function updateCardIndicators() {
  const indicatorsContainer = document.getElementById('cardIndicators');
  if (!indicatorsContainer) return;

  indicatorsContainer.innerHTML = '';

  filteredCards.forEach((_, index) => {
    const indicator = document.createElement('div');
    indicator.className = 'indicator';
    if (index === currentCardIndex) {
      indicator.classList.add('active');
    }
    indicatorsContainer.appendChild(indicator);
  });
}

function updateCardProgress() {
  const currentNumber = document.getElementById('currentCardNumber');
  const totalCards = document.getElementById('totalCards');

  if (currentNumber) {
    currentNumber.textContent = currentCardIndex + 1;
  }

  if (totalCards) {
    totalCards.textContent = filteredCards.length;
  }
}

function updateNavigationButtons() {
  const prevBtn = document.getElementById('prevCard');
  const nextBtn = document.getElementById('nextCard');

  if (prevBtn) {
    prevBtn.disabled = currentCardIndex === 0;
  }

  if (nextBtn) {
    nextBtn.disabled = currentCardIndex === filteredCards.length - 1;
  }
}

// Budget Swipe Cards Functions
function setupBudgetSwipeCards() {
  // Initialize filtered budget cards
  filteredBudgetCards = [...budgetTipsCards];

  // Setup budget category buttons
  setupBudgetCategoryButtons();

  // Setup budget navigation buttons
  setupBudgetCardNavigation();

  // Setup budget touch/swipe events
  setupBudgetTouchEvents();

  // Render initial budget cards
  renderBudgetCards();
  updateBudgetCardIndicators();
  updateBudgetCardProgress();
}

function setupBudgetCategoryButtons() {
  const categoryButtons = document.querySelectorAll('.budget-category-btn');

  categoryButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active class from all buttons
      categoryButtons.forEach(b => b.classList.remove('active'));
      // Add active class to clicked button
      btn.classList.add('active');

      // Filter cards based on category
      const category = btn.getAttribute('data-category');
      currentBudgetCategory = category;

      if (category === 'all') {
        filteredBudgetCards = [...budgetTipsCards];
      } else {
        filteredBudgetCards = budgetTipsCards.filter(card => card.category === category);
      }

      // Reset to first card
      currentBudgetCardIndex = 0;
      renderBudgetCards();
      updateBudgetCardIndicators();
      updateBudgetCardProgress();
    });
  });
}

function setupBudgetCardNavigation() {
  const prevBtn = document.getElementById('budgetPrevCard');
  const nextBtn = document.getElementById('budgetNextCard');
  const indicators = document.getElementById('budgetCardIndicators');

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (currentBudgetCardIndex > 0) {
        currentBudgetCardIndex--;
        renderBudgetCards();
        updateBudgetCardIndicators();
        updateBudgetCardProgress();
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (currentBudgetCardIndex < filteredBudgetCards.length - 1) {
        currentBudgetCardIndex++;
        renderBudgetCards();
        updateBudgetCardIndicators();
        updateBudgetCardProgress();
      }
    });
  }

  // Setup indicator clicks
  if (indicators) {
    indicators.addEventListener('click', (e) => {
      if (e.target.classList.contains('budget-indicator')) {
        const index = Array.from(indicators.children).indexOf(e.target);
        currentBudgetCardIndex = index;
        renderBudgetCards();
        updateBudgetCardIndicators();
        updateBudgetCardProgress();
      }
    });
  }
}

function setupBudgetTouchEvents() {
  const cardsWrapper = document.getElementById('budgetCardsWrapper');
  if (!cardsWrapper) return;

  let startX = 0;
  let startY = 0;
  let isDragging = false;

  cardsWrapper.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    isDragging = true;
  });

  cardsWrapper.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    e.preventDefault();
  });

  cardsWrapper.addEventListener('touchend', (e) => {
    if (!isDragging) return;

    const endX = e.changedTouches[0].clientX;
    const endY = e.changedTouches[0].clientY;
    const diffX = startX - endX;
    const diffY = startY - endY;

    // Only handle horizontal swipes
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
      if (diffX > 0) {
        // Swipe left - next card
        if (currentBudgetCardIndex < filteredBudgetCards.length - 1) {
          currentBudgetCardIndex++;
          renderBudgetCards();
          updateBudgetCardIndicators();
          updateBudgetCardProgress();
        }
      } else {
        // Swipe right - previous card
        if (currentBudgetCardIndex > 0) {
          currentBudgetCardIndex--;
          renderBudgetCards();
          updateBudgetCardIndicators();
          updateBudgetCardProgress();
        }
      }
    }

    isDragging = false;
  });
}

function renderBudgetCards() {
  const cardsWrapper = document.getElementById('budgetCardsWrapper');
  if (!cardsWrapper) return;

  cardsWrapper.innerHTML = '';

  filteredBudgetCards.forEach((card, index) => {
    const cardElement = createBudgetCardElement(card, index);
    cardsWrapper.appendChild(cardElement);
  });

  // Update navigation buttons
  updateBudgetNavigationButtons();
}

function createBudgetCardElement(card, index) {
  const cardDiv = document.createElement('div');
  cardDiv.className = 'budget-tip-card';

  if (index === currentBudgetCardIndex) {
    cardDiv.classList.add('active');
  } else if (index < currentBudgetCardIndex) {
    cardDiv.classList.add('prev');
  } else {
    cardDiv.classList.add('next');
  }

  const difficultyClass = `difficulty-${card.difficulty}`;
  const difficultyText = card.difficulty === 'easy' ? 'Easy' :
    card.difficulty === 'medium' ? 'Medium' : 'Hard';

  cardDiv.innerHTML = `
    <div class="budget-tip-category">${card.category.toUpperCase()}</div>
    <div class="budget-tip-icon">
      <i class="${card.icon}"></i>
    </div>
    <h3 class="budget-tip-title">${card.title}</h3>
    <p class="budget-tip-description">${card.description}</p>
    
    <div class="budget-tip-actions">
      <h4><i class="fas fa-tasks"></i> Action Steps</h4>
      <ul>
        ${card.actions.map(action => `<li>${action}</li>`).join('')}
      </ul>
    </div>
    
    <div class="budget-tip-difficulty">
      <span>Difficulty:</span>
      <span class="difficulty-badge ${difficultyClass}">${difficultyText}</span>
    </div>
  `;

  return cardDiv;
}

function updateBudgetCardIndicators() {
  const indicatorsContainer = document.getElementById('budgetCardIndicators');
  if (!indicatorsContainer) return;

  indicatorsContainer.innerHTML = '';

  filteredBudgetCards.forEach((_, index) => {
    const indicator = document.createElement('div');
    indicator.className = 'budget-indicator';
    if (index === currentBudgetCardIndex) {
      indicator.classList.add('active');
    }
    indicatorsContainer.appendChild(indicator);
  });
}

function updateBudgetCardProgress() {
  const currentNumber = document.getElementById('budgetCurrentCardNumber');
  const totalCards = document.getElementById('budgetTotalCards');

  if (currentNumber) {
    currentNumber.textContent = currentBudgetCardIndex + 1;
  }

  if (totalCards) {
    totalCards.textContent = filteredBudgetCards.length;
  }
}

function updateBudgetNavigationButtons() {
  const prevBtn = document.getElementById('budgetPrevCard');
  const nextBtn = document.getElementById('budgetNextCard');

  if (prevBtn) {
    prevBtn.disabled = currentBudgetCardIndex === 0;
  }

  if (nextBtn) {
    nextBtn.disabled = currentBudgetCardIndex === filteredBudgetCards.length - 1;
  }
}
