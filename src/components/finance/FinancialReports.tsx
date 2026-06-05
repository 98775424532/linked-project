import { FileText, Download } from 'lucide-react';

export default function FinancialReports() {
  const reports = [
    { title: 'Monthly Expense Report', desc: 'Detailed breakdown of all direct and indirect expenses.' },
    { title: 'Income Summary', desc: 'Consolidated view of sales and other income sources.' },
    { title: 'Profit Report (P&L)', desc: 'Official Profit and Loss statement for the current fiscal year.' },
    { title: 'Expense Category Breakdown', desc: 'Expenses categorized by departmental and operational costs.' },
    { title: 'Salary Expense Summary', desc: 'Total payroll, bonuses, and deductions overview.' },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
      <div className="px-6 py-5 border-b border-gray-200 bg-white">
        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 tracking-tight">
          <FileText className="h-5 w-5 text-gray-500" />
          Financial Reports
        </h3>
        <p className="text-sm text-gray-500 mt-1">Download official financial statements.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5">
         {reports.map((report, i) => (
            <div key={i} className="p-4 border border-gray-200 rounded-xl hover:border-blue-300 hover:shadow-sm transition-all group cursor-pointer bg-gray-50 hover:bg-white flex flex-col justify-between h-full">
               <div>
                  <h4 className="font-semibold text-gray-900 text-sm group-hover:text-blue-600 transition-colors mb-1">{report.title}</h4>
                  <p className="text-xs text-gray-500 mb-4">{report.desc}</p>
               </div>
               <button className="flex items-center gap-1.5 text-xs font-semibold text-blue-600 w-fit">
                  <Download className="h-3.5 w-3.5" /> Download PDF
               </button>
            </div>
         ))}
      </div>
    </div>
  );
}
