import { Calculator } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function ProfitLossSummary() {
  const data = [
    { name: 'Jan', revenue: 4000, expense: 2400 },
    { name: 'Feb', revenue: 3000, expense: 1398 },
    { name: 'Mar', revenue: 2000, expense: 9800 },
    { name: 'Apr', revenue: 2780, expense: 3908 },
    { name: 'May', revenue: 1890, expense: 4800 },
    { name: 'Jun', revenue: 2390, expense: 3800 },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full">
      <div className="px-6 py-5 border-b border-gray-200">
        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 tracking-tight">
          <Calculator className="h-5 w-5 text-blue-600" /> 
          Profit & Loss Summary
        </h3>
        <p className="text-sm text-gray-500 mt-1">
          // Future backend: Auto calculate profit & loss
        </p>
      </div>
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div className="space-y-4 mb-6">
           <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <span className="text-sm text-gray-600">Total Revenue</span>
              <span className="text-sm font-semibold text-gray-900">$125,400.00</span>
           </div>
           <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <span className="text-sm text-gray-600">Cost Of Goods Sold</span>
              <span className="text-sm font-semibold text-red-600">-$34,200.00</span>
           </div>
           <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <span className="text-sm text-gray-600">Gross Profit</span>
              <span className="text-sm font-semibold text-gray-900">$91,200.00</span>
           </div>
           <div className="flex justify-between items-center pb-3 border-b border-gray-100">
              <span className="text-sm text-gray-600">Operating Expenses</span>
              <span className="text-sm font-semibold text-red-600">-$14,000.00</span>
           </div>
           <div className="flex justify-between items-center pt-2">
              <span className="text-base font-bold text-gray-900">Net Profit</span>
              <span className="text-base font-bold text-green-600">$77,200.00</span>
           </div>
        </div>

        <div className="h-48 mt-auto">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} tickFormatter={(v) => `$${v/1000}k`} />
              <Tooltip cursor={{ fill: '#F3F4F6' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Bar dataKey="revenue" fill="#10B981" radius={[4, 4, 0, 0]} maxBarSize={40} />
              <Bar dataKey="expense" fill="#EF4444" radius={[4, 4, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
