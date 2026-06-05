import { Package, DollarSign, AlertTriangle, Clock, XCircle } from 'lucide-react';
import DashboardCard from '../cards/DashboardCard';

export default function InventoryKPICards() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
      <DashboardCard
        title="Total Products"
        value="1,248"
        icon={<Package className="h-5 w-5 border-gray-400" />}
        trend={{ value: 12.5, isPositive: true }}
      />
      <DashboardCard
        title="Inventory Value"
        value="$845,200"
        icon={<DollarSign className="h-5 w-5 border-gray-400" />}
        trend={{ value: 4.2, isPositive: true }}
      />
      <DashboardCard
        title="Low Stock"
        value="45"
        icon={<AlertTriangle className="h-5 w-5 text-yellow-500" />}
        trend={{ value: 2.1, isPositive: false }}
      />
      <DashboardCard
        title="Expiring Soon"
        value="12"
        icon={<Clock className="h-5 w-5 text-orange-500" />}
        trend={{ value: 0.5, isPositive: false }}
      />
      <DashboardCard
        title="Out of Stock"
        value="8"
        icon={<XCircle className="h-5 w-5 text-red-500" />}
        trend={{ value: 1.2, isPositive: false }}
      />
    </div>
  );
}
