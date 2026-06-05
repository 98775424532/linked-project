import { DollarSign, TrendingDown, TrendingUp, CreditCard, Users, Wallet } from 'lucide-react';
import DashboardCard from '../cards/DashboardCard';

export default function FinanceKPICards() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      <DashboardCard
        title="Total Income"
        value="$125,400"
        icon={<TrendingUp className="h-5 w-5 text-green-500" />}
        trend={{ value: 12.5, isPositive: true }}
      />
      <DashboardCard
        title="Total Expenses"
        value="$48,200"
        icon={<TrendingDown className="h-5 w-5 text-red-500" />}
        trend={{ value: 4.2, isPositive: false }}
      />
      <DashboardCard
        title="Net Profit"
        value="$77,200"
        icon={<DollarSign className="h-5 w-5 text-blue-500" />}
        trend={{ value: 18.1, isPositive: true }}
      />
      <DashboardCard
        title="Pending Payments"
        value="$12,450"
        icon={<CreditCard className="h-5 w-5 text-orange-500" />}
        trend={{ value: 2.1, isPositive: false }}
      />
      <DashboardCard
        title="Monthly Salaries"
        value="$24,000"
        icon={<Users className="h-5 w-5 text-gray-500" />}
        trend={{ value: 0.5, isPositive: false }}
      />
      <DashboardCard
        title="Cash Balance"
        value="$145,800"
        icon={<Wallet className="h-5 w-5 text-indigo-500" />}
        trend={{ value: 8.2, isPositive: true }}
      />
    </div>
  );
}
