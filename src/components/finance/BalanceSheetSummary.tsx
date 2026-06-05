import { FileText } from 'lucide-react';

export default function BalanceSheetSummary() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden flex flex-col h-full">
      <div className="px-6 py-5 border-b border-gray-200">
        <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2 tracking-tight">
          <FileText className="h-5 w-5 text-indigo-600" />
          Balance Sheet Summary
        </h3>
        <p className="text-sm text-gray-500 mt-1">Snapshot of company's financial position.</p>
      </div>

      <div className="p-6 flex-1 flex flex-col gap-6">
        {/* Assets */}
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-3">Assets</h4>
          <div className="space-y-3">
             <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">Cash</span>
                <span className="font-medium text-gray-900">$145,800.00</span>
             </div>
             <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">Inventory Value</span>
                <span className="font-medium text-gray-900">$845,200.00</span>
             </div>
             <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">Accounts Receivable</span>
                <span className="font-medium text-gray-900">$32,500.00</span>
             </div>
             <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">Equipment</span>
                <span className="font-medium text-gray-900">$15,000.00</span>
             </div>
             <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                <span className="font-bold text-gray-900 text-sm">Total Assets</span>
                <span className="font-bold text-indigo-600 text-sm">$1,038,500.00</span>
             </div>
          </div>
        </div>

        {/* Liabilities */}
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-3">Liabilities</h4>
          <div className="space-y-3">
             <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">Pending Payments (Payables)</span>
                <span className="font-medium text-gray-900">$12,450.00</span>
             </div>
             <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">Short-term Loans</span>
                <span className="font-medium text-gray-900">$0.00</span>
             </div>
             <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                <span className="font-bold text-gray-900 text-sm">Total Liabilities</span>
                <span className="font-bold text-orange-600 text-sm">$12,450.00</span>
             </div>
          </div>
        </div>

        {/* Equity */}
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-3">Equity</h4>
          <div className="space-y-3">
             <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">Owner Capital</span>
                <span className="font-medium text-gray-900">$500,000.00</span>
             </div>
             <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">Retained Earnings</span>
                <span className="font-medium text-gray-900">$526,050.00</span>
             </div>
             <div className="flex justify-between items-center pt-2 border-t border-gray-100">
                <span className="font-bold text-gray-900 text-sm">Total Equity</span>
                <span className="font-bold text-blue-600 text-sm">$1,026,050.00</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
