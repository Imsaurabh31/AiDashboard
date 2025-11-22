// Mock Data Generator
export function generateMockData(filters = {}) {
  const { dateRange = '7d', category = 'all' } = filters;
  
  const days = dateRange === '7d' ? 7 : dateRange === '30d' ? 30 : 90;
  const dates = generateDates(days);
  
  return {
    sales: generateSalesData(dates, category),
    traffic: generateTrafficData(dates),
    users: generateUsersData(dates),
    revenue: generateRevenueData(dates, category),
    metrics: generateMetrics(category),
    topProducts: generateTopProducts(category),
    userActivity: generateUserActivity()
  };
}

function generateDates(days) {
  const dates = [];
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    dates.push(date.toISOString().split('T')[0]);
  }
  return dates;
}

function generateSalesData(dates, category) {
  return dates.map(date => ({
    date,
    sales: Math.floor(Math.random() * 1000) + 500,
    orders: Math.floor(Math.random() * 50) + 20,
    category: category === 'all' ? 'mixed' : category
  }));
}

function generateTrafficData(dates) {
  return dates.map(date => ({
    date,
    visitors: Math.floor(Math.random() * 5000) + 2000,
    pageViews: Math.floor(Math.random() * 15000) + 8000,
    bounceRate: (Math.random() * 30 + 20).toFixed(1)
  }));
}

function generateUsersData(dates) {
  return dates.map(date => ({
    date,
    newUsers: Math.floor(Math.random() * 200) + 50,
    activeUsers: Math.floor(Math.random() * 800) + 400,
    returningUsers: Math.floor(Math.random() * 300) + 150
  }));
}

function generateRevenueData(dates, category) {
  const multiplier = category === 'premium' ? 1.5 : category === 'basic' ? 0.7 : 1;
  
  return dates.map(date => ({
    date,
    revenue: Math.floor((Math.random() * 10000 + 5000) * multiplier),
    profit: Math.floor((Math.random() * 3000 + 1500) * multiplier),
    expenses: Math.floor((Math.random() * 2000 + 1000) * multiplier)
  }));
}

function generateMetrics(category) {
  const base = {
    totalRevenue: 125000,
    totalUsers: 8500,
    conversionRate: 3.2,
    avgOrderValue: 85
  };
  
  const multiplier = category === 'premium' ? 1.3 : category === 'basic' ? 0.8 : 1;
  
  return {
    totalRevenue: Math.floor(base.totalRevenue * multiplier),
    totalUsers: Math.floor(base.totalUsers * multiplier),
    conversionRate: (base.conversionRate * multiplier).toFixed(1),
    avgOrderValue: Math.floor(base.avgOrderValue * multiplier),
    growth: {
      revenue: (Math.random() * 20 + 5).toFixed(1),
      users: (Math.random() * 15 + 3).toFixed(1),
      conversion: (Math.random() * 5 + 1).toFixed(1),
      orders: (Math.random() * 25 + 8).toFixed(1)
    }
  };
}

function generateTopProducts(category) {
  const products = [
    { name: 'Premium Analytics', sales: 1250, revenue: 62500, growth: 15.3 },
    { name: 'Basic Dashboard', sales: 890, revenue: 35600, growth: 8.7 },
    { name: 'Pro Reports', sales: 650, revenue: 45500, growth: 22.1 },
    { name: 'Custom Widgets', sales: 420, revenue: 25200, growth: -2.3 },
    { name: 'API Access', sales: 380, revenue: 19000, growth: 12.8 }
  ];
  
  return products.filter(product => 
    category === 'all' || 
    (category === 'premium' && product.name.includes('Premium')) ||
    (category === 'basic' && product.name.includes('Basic')) ||
    (category === 'pro' && product.name.includes('Pro'))
  );
}

function generateUserActivity() {
  const activities = [
    'User logged in',
    'New order placed',
    'Payment processed',
    'Report generated',
    'Dashboard viewed',
    'Settings updated',
    'Export completed',
    'Alert triggered'
  ];
  
  return Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    user: `User ${Math.floor(Math.random() * 1000) + 1}`,
    activity: activities[Math.floor(Math.random() * activities.length)],
    timestamp: new Date(Date.now() - Math.random() * 86400000).toLocaleString(),
    status: Math.random() > 0.2 ? 'success' : 'warning'
  }));
}