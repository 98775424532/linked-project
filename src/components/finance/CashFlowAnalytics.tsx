import { Activity } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export default function CashFlowAnalytics() {
  const data = [
    { name: 'Week 1', inflow: 12000, outflow: 8000 },
    { name: 'Week 2', inflow: 19000, outflow: 10000 },
    { name: 'Week 3', inflow: 15000, outflow: 12000 },
    { name: 'Week 4', inflow: 22000, outflow: 9000 },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full">
      <div className="px-6 py-5 border-b border-gray-200 flex items-center justify-between">
        <div>
           <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 tracking-tight">
             <Activity className="h-5 w-5 text-green-600" />
             Cash Flow Analytics
           </h3>
           <p className="text-sm text-gray-500 mt-1">Inflow vs outflow over the current month.</p>
        </div>
        <select className="border border-gray-300 rounded-lg text-sm px-3 py-1.5 focus:ring-2 focus:ring-blue-600 outline-none">
          <option>This Month</option>
          <option>Last Month</option>
          <option>Last 3 Months</option>
        </select>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div className="grid grid-cols-2 gap-4 mb-6">
           <div className="bg-green-50 p-4 rounded-xl border border-green-100">
              <span className="text-sm font-medium text-green-700 block mb-1">Total Inflow</span>
              <span className="text-2xl font-bold text-green-900 tracking-tight">$68,000.00</span>
           </div>
           <div className="bg-red-50 p-4 rounded-xl border border-red-100">
              <span className="text-sm font-medium text-red-700 block mb-1">Total Outflow</span>
              <span className="text-2xl font-bold text-red-900 tracking-tight">$39,000.00</span>
           </div>
        </div>

        <div className="h-56 mt-auto">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorInflow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorOutflow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#EF4444" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} tickFormatter={(v) => `$${v/1000}k`} />
              <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Area type="monotone" dataKey="inflow" stroke="#10B981" fillOpacity={1} fill="url(#colorInflow)" strokeWidth={2} />
              <Area type="monotone" dataKey="outflow" stroke="#EF4444" fillOpacity={1} fill="url(#colorOutflow)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
