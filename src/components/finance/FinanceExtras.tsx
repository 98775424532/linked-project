import { CalendarClock, Percent, FilePenLine } from 'lucide-react';

export default function FinanceExtras() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
       <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
             <h4 className="font-semibold text-gray-900 flex items-center gap-2">
               <CalendarClock className="h-4 w-4 text-blue-500" />
               Recurring Expenses
             </h4>
             <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded border border-blue-100 font-medium">Coming Soon</span>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed">
            Set up automatic monthly expenses for rent, internet, and software subscriptions. Due payment reminders and auto-posting.
          </p>
       </div>
       
       <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
             <h4 className="font-semibold text-gray-900 flex items-center gap-2">
               <Percent className="h-4 w-4 text-purple-500" />
               Tax Summary
             </h4>
             <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded border border-gray-200 font-medium">Preparation</span>
          </div>
          <div className="space-y-2 mt-3">
             <div className="flex justify-between text-xs"><span className="text-gray-500">Input Tax (Purchases)</span><span className="font-semibold">$4,500.00</span></div>
             <div className="flex justify-between text-xs"><span className="text-gray-500">Output Tax (Sales)</span><span className="font-semibold">$12,400.00</span></div>
             <div className="flex justify-between text-xs pt-1 border-t border-gray-100"><span className="text-gray-900 font-medium">Tax Payable</span><span className="font-bold text-red-600">$7,900.00</span></div>
          </div>
       </div>

       <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-2 mb-2">
             <FilePenLine className="h-4 w-4 text-orange-500" />
             <h4 className="font-semibold text-gray-900">Financial Notes</h4>
          </div>
          <div className="bg-yellow-50 p-3 rounded border border-yellow-100 h-20 overflow-hidden">
             <p className="text-xs text-yellow-800 font-medium">
               // Future backend logic:<br/>
               // Auto create expense from purchases <br/>
               // Auto create income from sales <br/>
             </p>
          </div>
       </div>
    </div>
  );
}
