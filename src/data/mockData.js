export const revenueData = [
  { month: 'SEP', revenue: 18200, expenses: 12400 },
  { month: 'OCT', revenue: 20100, expenses: 13800 },
  { month: 'NOV', revenue: 19500, expenses: 11900 },
  { month: 'DEC', revenue: 23400, expenses: 15200 },
  { month: 'JAN', revenue: 21800, expenses: 13100 },
  { month: 'FEB', revenue: 22093, expenses: 8953 },
  { month: 'MAR', revenue: 24830, expenses: 9410 },
];

export const transactions = [
  { id: 1, type: 'sale', title: 'Sale — Table 12', time: 'Today, 11:42 AM', amount: +86.50, icon: '🧾', color: '#22c55e' },
  { id: 2, type: 'expense', title: 'Supplier — FreshFarm Co.', time: 'Today, 9:15 AM', amount: -320.00, icon: '📦', color: '#f97316' },
  { id: 3, type: 'sale', title: 'Sale — Takeaway Order', time: 'Yesterday, 4:38 PM', amount: +42.00, icon: '🧾', color: '#22c55e' },
  { id: 4, type: 'expense', title: 'Electricity Bill', time: 'Yesterday, 2:00 PM', amount: -185.00, icon: '⚡', color: '#eab308' },
  { id: 5, type: 'sale', title: 'Online Order #88', time: 'Mar 1, 11:10 AM', amount: +128.00, icon: '🧾', color: '#22c55e' },
];

export const alerts = [
  {
    id: 1,
    title: 'Low Stock: Artisan Jam',
    desc: 'Only 4 units left. Last sold 2 hrs ago.',
    icon: '⚠️',
    bgColor: '#78350f',
    severity: 'warning',
  },
  {
    id: 2,
    title: 'Expense Spike Detected',
    desc: 'Supplier costs 18% above monthly avg.',
    icon: '📊',
    bgColor: '#1e3a5f',
    severity: 'info',
  },
  {
    id: 3,
    title: 'Monthly Goal On Track',
    desc: '82% of $30K revenue goal hit.',
    icon: '🎯',
    bgColor: '#14532d',
    severity: 'success',
  },
  {
    id: 4,
    title: 'Q1 Report Ready',
    desc: 'Your Q1 2026 summary is ready to view.',
    icon: '💡',
    bgColor: '#1e1b4b',
    severity: 'neutral',
  },
];

export const monthlyGoals = [
  { label: 'Revenue', current: 24830, target: 30000, color: '#22c55e', icon: '📈' },
  { label: 'Expense Budget', current: 9410, target: 12000, color: '#f97316', icon: '🗂️' },
  { label: 'New Customers', current: 42, target: 60, color: '#3b82f6', icon: '👥', prefix: '', suffix: '' },
  { label: 'Units Sold', current: 844, target: 930, color: '#a855f7', icon: '📦', prefix: '', suffix: '' },
];

export const topProducts = [
  { name: 'COFFEE', sub: 'Specialty Coffee ·', revenue: 4210, change: +18.2, icon: '☕', trending: true },
  { name: 'BAKERY', sub: 'Croissant Pack · Ba...', revenue: 3080, change: +9.4, icon: '🥐', trending: true },
  { name: 'JAM', sub: 'Artisan Jam · Grocery', revenue: 2240, change: -3.1, icon: '🍓', trending: false },
  { name: 'TEA', sub: 'Herbal Tea Box · B...', revenue: 1550, change: +5.7, icon: '🍵', trending: true },
];

export const stats = [
  { label: 'Total Revenue', value: '$24,830', change: '+12.4%', sub: 'vs $22,093 last month', up: true },
  { label: 'Total Expenses', value: '$9,410', change: '+5.1%', sub: 'vs $8,953 last month', up: false },
  { label: 'Net Profit', value: '$15,420', change: '+18.2%', sub: 'Margin: 62.1%', up: true },
  { label: 'Active Customers', value: '347', change: '+8.7%', sub: '42 new this month', up: true },
];