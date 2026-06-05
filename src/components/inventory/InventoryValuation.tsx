import { Calculator, HelpCircle } from 'lucide-react';

export default function InventoryValuation() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 overflow-hidden">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-gray-900 tracking-tight flex items-center gap-2">
             <Calculator className="h-5 w-5 text-blue-600" />
             Inventory Valuation Summary
          </h3>
          <p className="text-sm text-gray-500 mt-1">Real-time asset value calculations across all products.</p>
        </div>
        <div className="relative group">
           <select className="pl-3 pr-8 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 hover:bg-gray-50 cursor-pointer text-gray-700 font-medium transition-colors appearance-none outline-none">
              <option>FIFO (First In First Out)</option>
              <option>LIFO (Last In First Out)</option>
              <option>Average Costing</option>
           </select>
           <HelpCircle className="h-4 w-4 text-gray-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none group-hover:text-gray-600 transition-colors" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-gray-100 pt-6">
         <div className="bg-gray-50 rounded-xl p-5 border border-gray-200 shadow-inner">
            <span className="text-sm font-medium text-gray-500 block mb-1">Total Asset Value (FIFO)</span>
            <span className="text-3xl font-bold text-gray-900 tracking-tight">$845,200.00</span>
            <div className="mt-3 text-xs bg-white border border-gray-200 p-2 rounded text-gray-600 leading-relaxed shadow-sm">
               // Future backend: <br/>
               // Inventory costing calculation engine <br/>
               // FIFO stock layer processing <br/>
               // Average costing recalculation
            </div>
         </div>
         <div className="space-y-4">
             <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                <span className="text-sm text-gray-600">Total Purchase Value</span>
                <span className="text-sm font-semibold text-gray-900">$620,000.00</span>
             </div>
             <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                <span className="text-sm text-gray-600">Cost of Goods Sold (COGS)</span>
                <span className="text-sm font-semibold text-gray-900">$180,500.00</span>
             </div>
             <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                <span className="text-sm text-gray-600">Gross Margin Valuation</span>
                <span className="text-sm font-semibold text-green-600">32.4%</span>
             </div>
         </div>
         <div className="bg-gradient-to-br from-blue-50 to-indigo-50/30 rounded-xl p-5 border border-blue-100">
            <h4 className="font-semibold text-blue-900 text-sm mb-2">Valuation Impact (Monthly)</h4>
            <div className="h-24 flex items-end gap-2 mt-4">
               {/* Simple mock chart */}
               <div className="w-1/4 bg-blue-200 rounded-t-sm h-[40%] hover:bg-blue-300 transition-colors" title="Week 1" />
               <div className="w-1/4 bg-blue-300 rounded-t-sm h-[60%] hover:bg-blue-400 transition-colors" title="Week 2" />
               <div className="w-1/4 bg-blue-400 rounded-t-sm h-[50%] hover:bg-blue-500 transition-colors" title="Week 3" />
               <div className="w-1/4 bg-blue-600 rounded-t-sm h-[90%] hover:bg-blue-700 transition-colors relative group" title="Week 4">
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[10px] font-medium py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                    Peak Value
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
