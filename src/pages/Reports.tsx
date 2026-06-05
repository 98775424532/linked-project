import { 
  BarChart3, 
  Download, 
  TrendingUp, 
  ShoppingBag, 
  Package, 
  DollarSign, 
  FileText, 
  ShoppingCart,
  Calendar,
  Filter,
  PieChart as PieChartIcon
} from 'lucide-react';
import { useState } from 'react';
import { 
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, 
  BarChart, Bar, Legend
} from 'recharts';

const reportCategories = [
  {
    title: 'Sales Reports',
    icon: <ShoppingBag className="h-5 w-5 text-blue-500" />,
    reports: [
       { name: 'Sales Summary', desc: 'Overall sales performance over time.' },
       { name: 'Sales by Product', desc: 'Revenue breakdowns by item.' },
       { name: 'Sales by Customer', desc: 'Top buyers and revenue per customer.' },
       { name: 'Tax on Sales', desc: 'Output taxes collected from orders.' },
    ]
  },
  {
    title: 'Purchase & Vendor',
    icon: <ShoppingCart className="h-5 w-5 text-orange-500" />,
    reports: [
       { name: 'Purchase Summary', desc: 'Total purchases and order history.' },
       { name: 'Vendor Balances', desc: 'Outstanding payables by vendor.' },
       { name: 'Purchase by Item', desc: 'Itemized vendor purchase costs.' },
    ]
  },
  {
    title: 'Inventory & Stock',
    icon: <Package className="h-5 w-5 text-purple-500" />,
    reports: [
       { name: 'Inventory Valuation', desc: 'Overall value of current stock.' },
       { name: 'Low Stock Alerts', desc: 'Products below reorder threshold.' },
       { name: 'Stock Movement', desc: 'Inflow and outflow analysis of items.' },
    ]
  },
  {
    title: 'Financial Statements',
    icon: <DollarSign className="h-5 w-5 text-green-500" />,
    reports: [
       { name: 'Profit & Loss', desc: 'Revenue, cogs, expenses and net profit.' },
       { name: 'Balance Sheet', desc: 'Company assets, liabilities and equity.' },
       { name: 'Cash Flow', desc: 'Analysis of operating cash movements.' },
       { name: 'Expense Summary', desc: 'Detailed view of direct/indirect costs.' },
    ]
  }
];

const revenueExpenseData = [
  { name: 'Jan', revenue: 45000, expense: 32000 },
  { name: 'Feb', revenue: 52000, expense: 35000 },
  { name: 'Mar', revenue: 48000, expense: 31000 },
  { name: 'Apr', revenue: 61000, expense: 38000 },
  { name: 'May', revenue: 59000, expense: 36000 },
  { name: 'Jun', revenue: 68000, expense: 41000 },
];

const topProductsData = [
  { name: 'Electronics', sales: 42000 },
  { name: 'Furniture', sales: 28000 },
  { name: 'Office Supplies', sales: 15000 },
  { name: 'Software', sales: 31000 },
];

export default function Reports() {
  const [dateRange, setDateRange] = useState('This Year');

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto pb-10">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between sticky top-0 bg-[#F9FAFB] z-10 py-2 border-b border-gray-200 lg:border-none">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Reports Center</h1>
          <p className="text-sm text-gray-500 mt-1">Generate comprehensive business intelligence and financial statements.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
           <div className="relative">
              <select 
                 value={dateRange} 
                 onChange={e => setDateRange(e.target.value)} 
                 className="appearance-none pl-10 pr-10 py-2.5 border border-gray-300 rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 hover:bg-gray-50 cursor-pointer text-gray-700 font-medium transition-colors outline-none w-full min-w-[160px] shadow-sm"
              >
                <option>This Month</option>
                <option>Last Month</option>
                <option>This Quarter</option>
                <option>This Year</option>
                <option>Custom Range</option>
              </select>
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
           </div>
           
          <button className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-gray-800 shadow-sm border border-gray-300 hover:bg-gray-50 transition-colors">
            <Download className="h-4 w-4" />
            Export All
          </button>
        </div>
      </div>

      {/* Analytics Overview Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {/* Revenue vs Expenses Chart */}
         <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm p-6 flex flex-col">
            <div className="flex items-center justify-between mb-6">
               <div>
                  <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                     <TrendingUp className="h-5 w-5 text-blue-500" />
                     Revenue vs Expenses
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">Financial performance over time.</p>
               </div>
               <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"><Filter className="h-4 w-4"/></button>
            </div>
            <div className="flex-1 h-72 min-h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueExpenseData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorExp" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#EF4444" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#EF4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} tickFormatter={(v) => `$${v/1000}k`} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                  <Legend verticalAlign="top" height={36} iconType="circle" />
                  <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#3B82F6" fillOpacity={1} fill="url(#colorRev)" strokeWidth={2} />
                  <Area type="monotone" dataKey="expense" name="Expenses" stroke="#EF4444" fillOpacity={1} fill="url(#colorExp)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
         </div>

         {/* Top Categories Chart */}
         <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 flex flex-col">
            <div className="flex items-center justify-between mb-6">
               <div>
                  <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                     <PieChartIcon className="h-5 w-5 text-purple-500" />
                     Sales by Category
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">Top performing segments limit.</p>
               </div>
            </div>
            <div className="flex-1 h-72 min-h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topProductsData} layout="vertical" margin={{ top: 0, right: 0, left: 10, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E5E7EB" />
                  <XAxis type="number" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6B7280' }} tickFormatter={(v) => `$${v/1000}k`} />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#374151', fontWeight: 500 }} width={100} />
                  <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} cursor={{ fill: '#F3F4F6' }} />
                  <Bar dataKey="sales" name="Sales Vol." fill="#8B5CF6" radius={[0, 4, 4, 0]} maxBarSize={30} />
                </BarChart>
              </ResponsiveContainer>
            </div>
         </div>
      </div>

      {/* Reports Directory */}
      <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">Report Directory</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         {reportCategories.map((category, idx) => (
            <div key={idx} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
               <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center gap-3">
                  <div className="p-2 bg-white rounded-lg shadow-sm border border-gray-200">
                     {category.icon}
                  </div>
                  <h3 className="font-bold text-gray-900">{category.title}</h3>
               </div>
               <div className="divide-y divide-gray-100 flex-1">
                  {category.reports.map((report, rIdx) => (
                     <div key={rIdx} className="p-4 hover:bg-blue-50/50 transition-colors group cursor-pointer block">
                        <div className="flex items-start justify-between">
                           <div>
                              <h4 className="font-semibold text-gray-900 text-sm group-hover:text-blue-700 transition-colors">{report.name}</h4>
                              <p className="text-xs text-gray-500 mt-1 leading-relaxed">{report.desc}</p>
                           </div>
                           <button className="text-gray-400 group-hover:text-blue-600 p-1 rounded hover:bg-blue-100 transition-colors pt-0">
                              <FileText className="h-4 w-4" />
                           </button>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         ))}
      </div>

    </div>
  );
}
