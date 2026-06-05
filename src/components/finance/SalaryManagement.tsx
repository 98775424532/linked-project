import { Users, DollarSign } from 'lucide-react';

export default function SalaryManagement() {
  const salaries = [
    { id: 1, name: 'Alice Cooper', role: 'Store Manager', type: 'Monthly Salary', amount: 4500, status: 'Paid', date: '2026-05-28' },
    { id: 2, name: 'Bob Smith', role: 'Sales Associate', type: 'Monthly Salary', amount: 3200, status: 'Pending', date: '2026-05-30' },
    { id: 3, name: 'Charlie Davis', role: 'Warehouse Staff', type: 'Daily Wages', amount: 800, status: 'Paid', date: '2026-05-25' },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
      <div className="px-6 py-5 border-b border-gray-200 flex items-center justify-between bg-white">
        <div>
           <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 tracking-tight">
             <Users className="h-5 w-5 text-gray-500" />
             Salary & Wages
           </h3>
           <p className="text-sm text-gray-500 mt-1">Manage employee payouts.</p>
        </div>
        <button className="px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-100 transition-colors">
          Process Payroll
        </button>
      </div>
      <div className="divide-y divide-gray-100">
         {salaries.map(s => (
            <div key={s.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
               <div>
                  <h4 className="font-semibold text-gray-900 text-sm">{s.name}</h4>
                  <p className="text-xs text-gray-500">{s.role} • {s.type}</p>
               </div>
               <div className="text-right">
                  <p className="font-bold text-gray-900 flex items-center justify-end gap-1">
                     <DollarSign className="h-3.5 w-3.5 text-gray-400" />
                     {s.amount.toLocaleString()}
                  </p>
                  <span className={`text-[10px] uppercase font-bold tracking-wider rounded px-1.5 py-0.5 mt-1 inline-block ${s.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                     {s.status}
                  </span>
               </div>
            </div>
         ))}
      </div>
    </div>
  );
}
