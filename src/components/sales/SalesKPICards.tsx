import { BadgeDollarSign, Truck, CreditCard, Users } from 'lucide-react';
import DashboardCard from '../cards/DashboardCard';

export default function SalesKPICards() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <DashboardCard
        title="Total Sales"
        value="$342,890.00"
        icon={<BadgeDollarSign className="h-5 w-5" />}
        trend={{ value: 15.2, isPositive: true }}
      />
      <DashboardCard
        title="Pending Deliveries"
        value="28"
        icon={<Truck className="h-5 w-5" />}
        trend={{ value: 3.1, isPositive: false }}
      />
      <DashboardCard
        title="Pending Payments"
        value="$54,200.00"
        icon={<CreditCard className="h-5 w-5" />}
        trend={{ value: 1.8, isPositive: false }}
      />
      <DashboardCard
        title="Total Customers"
        value="1,248"
        icon={<Users className="h-5 w-5" />}
        trend={{ value: 8.4, isPositive: true }}
      />
    </div>
  );
}
