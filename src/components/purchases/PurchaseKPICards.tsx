import { ShoppingCart, Clock, CreditCard, Users } from 'lucide-react';
import DashboardCard from '../cards/DashboardCard';

export default function PurchaseKPICards() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <DashboardCard
        title="Total Purchases"
        value="$245,890.00"
        icon={<ShoppingCart className="h-5 w-5" />}
        trend={{ value: 12.5, isPositive: true }}
      />
      <DashboardCard
        title="Pending Receipts"
        value="14"
        icon={<Clock className="h-5 w-5" />}
        trend={{ value: 4.2, isPositive: false }}
      />
      <DashboardCard
        title="Pending Payments"
        value="$34,200.00"
        icon={<CreditCard className="h-5 w-5" />}
        trend={{ value: 2.1, isPositive: false }}
      />
      <DashboardCard
        title="Total Vendors"
        value="48"
        icon={<Users className="h-5 w-5" />}
        trend={{ value: 5.4, isPositive: true }}
      />
    </div>
  );
}
