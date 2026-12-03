export const brandInfo = {
  name: 'Alpha SaaS',
  region: 'Startup India',
};

export const currentUser = {
  name: 'Ananya Deshmukh',
  role: 'Operations Lead',
  email: 'ananya@alphasaas.in',
  initials: 'AD',
  avatarUrl: '/src/assets/images/avatar_admin_user_1796315638661.jpg',
};

export const navLinks = [
  { label: 'Dashboard', path: '/', iconKey: 'dashboard' },
  { label: 'Sales', path: '/sales', iconKey: 'sales' },
  { label: 'Transactions', path: '/transactions', iconKey: 'transactions' },
  { label: 'Customers', path: '/customers', iconKey: 'customers' },
  { label: 'Settings', path: '/settings', iconKey: 'settings' },
];

export const summaryCardsData = [
  {
    id: 'total-sales',
    title: 'Total Sales',
    value: '₹48,92,450',
    changePercent: '+14.2%',
    isPositive: true,
    periodLabel: 'vs last month',
    iconKey: 'sales',
  },
  {
    id: 'active-users',
    title: 'Active Users',
    value: '12,840',
    changePercent: '+8.6%',
    isPositive: true,
    periodLabel: 'vs last month',
    iconKey: 'users',
  },
  {
    id: 'pending-transactions',
    title: 'Pending Transactions',
    value: '23',
    changePercent: '-4.1%',
    isPositive: false,
    periodLabel: 'vs last week',
    iconKey: 'pending',
  },
];

export const transactionsData = [
  {
    id: 'TXN-9041',
    customer: 'Zeta FinTech Pvt Ltd',
    amount: 145000,
    status: 'Completed',
    date: '03 Dec 2026',
  },
  {
    id: 'TXN-9040',
    customer: 'Aarav Logistics Bengaluru',
    amount: 78500,
    status: 'Pending',
    date: '03 Dec 2026',
  },
  {
    id: 'TXN-9039',
    customer: 'Kaveri Cloud Systems',
    amount: 210000,
    status: 'Completed',
    date: '02 Dec 2026',
  },
  {
    id: 'TXN-9038',
    customer: 'Nikhil Retail Tech',
    amount: 34200,
    status: 'Completed',
    date: '02 Dec 2026',
  },
  {
    id: 'TXN-9037',
    customer: 'Pranav HealthCare Pune',
    amount: 92000,
    status: 'Failed',
    date: '01 Dec 2026',
  },
  {
    id: 'TXN-9036',
    customer: 'Meera EdTech Solutions',
    amount: 56800,
    status: 'Completed',
    date: '01 Dec 2026',
  },
  {
    id: 'TXN-9035',
    customer: 'Surya Energy Analytics',
    amount: 164500,
    status: 'Pending',
    date: '30 Nov 2026',
  },
  {
    id: 'TXN-9034',
    customer: 'Vikram Manufacturing Co',
    amount: 128000,
    status: 'Completed',
    date: '30 Nov 2026',
  },
  {
    id: 'TXN-9033',
    customer: 'Rohan Commerce Mumbai',
    amount: 45900,
    status: 'Completed',
    date: '29 Nov 2026',
  },
  {
    id: 'TXN-9032',
    customer: 'Deepak AgriTech Labs',
    amount: 67400,
    status: 'Pending',
    date: '29 Nov 2026',
  },
  {
    id: 'TXN-9031',
    customer: 'Isha Media Works',
    amount: 29500,
    status: 'Completed',
    date: '28 Nov 2026',
  },
  {
    id: 'TXN-9030',
    customer: 'Tarun Supply Chain',
    amount: 185000,
    status: 'Completed',
    date: '28 Nov 2026',
  },
  {
    id: 'TXN-9029',
    customer: 'Nandini Legal SaaS',
    amount: 51200,
    status: 'Failed',
    date: '27 Nov 2026',
  },
  {
    id: 'TXN-9028',
    customer: 'Kabir Mobility India',
    amount: 112600,
    status: 'Completed',
    date: '27 Nov 2026',
  },
  {
    id: 'TXN-9027',
    customer: 'Shreya Payments Desk',
    amount: 84000,
    status: 'Completed',
    date: '26 Nov 2026',
  },
];

export const placeholderPagesContent = {
  sales: {
    title: 'Sales Overview',
    subtitle: 'Revenue analytics, subscription tiers, and GST invoice summaries across India.',
    highlights: [
      { label: 'Annual Recurring Revenue', value: '₹5.87 Cr' },
      { label: 'Net Revenue Retention', value: '118.4%' },
      { label: 'Active Paid Workspaces', value: '412' },
    ],
    ctaLabel: 'Return to Dashboard',
    ctaPath: '/',
  },
  transactions: {
    title: 'Transactions Ledger',
    subtitle: 'Complete settlement history for UPI, NEFT, RTGS, and corporate card payouts.',
    highlights: [
      { label: 'Settlement Cycle', value: 'T+1 Banking Day' },
      { label: 'Success Rate (30d)', value: '98.4%' },
      { label: 'Pending Review', value: '23 Payouts' },
    ],
    ctaLabel: 'View Recent Activity on Dashboard',
    ctaPath: '/',
  },
  customers: {
    title: 'Customer Directory',
    subtitle: 'Enterprise accounts, startup cohort workspaces, and billing contacts.',
    highlights: [
      { label: 'Total Organizations', value: '648' },
      { label: 'Enterprise Plans', value: '94' },
      { label: 'Onboarding Queue', value: '16 Accounts' },
    ],
    ctaLabel: 'Return to Dashboard',
    ctaPath: '/',
  },
  settings: {
    title: 'Workspace Settings',
    subtitle: 'Configure organization profile, GSTIN tax details, and team access permissions.',
    highlights: [
      { label: 'Organization', value: 'Alpha SaaS Startup India' },
      { label: 'Default Currency', value: 'INR (₹)' },
      { label: 'Timezone', value: 'IST (UTC+05:30)' },
    ],
    ctaLabel: 'Return to Dashboard',
    ctaPath: '/',
  },
};
