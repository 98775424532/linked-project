import { X, SlidersHorizontal, AlertCircle } from 'lucide-react';
import { useState } from 'react';

export default function InventoryAdjustmentModal({ isOpen, onClose, product }: any) {
  if (!isOpen) return null;

  const [type, setType] = useState('Decrease');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-gray-100 text-gray-600 rounded-lg">
              <SlidersHorizontal className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold text-gray-900 tracking-tight">Adjust Stock</h2>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
           <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 flex justify-between items-center">
              <div>
                <p className="text-sm font-semibold text-gray-900">{product?.productName || 'Sample Product'}</p>
                <p className="text-xs text-gray-500">SKU: {product?.sku || 'SKU-001'}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">Current</p>
                <p className="text-xl font-bold text-gray-900">{product?.currentStock || 0}</p>
              </div>
           </div>

           <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Adjustment Type</label>
                    <select value={type} onChange={(e) => setType(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm bg-white shadow-sm">
                       <option>Increase</option>
                       <option>Decrease</option>
                       <option>Damaged</option>
                       <option>Returned</option>
                       <option>Correction</option>
                    </select>
                 </div>
                 <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Quantity</label>
                    <input type="number" min="1" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm shadow-sm bg-white" placeholder="0" />
                 </div>
              </div>
              <div className="space-y-2">
                 <label className="block text-sm font-medium text-gray-700">Reason / Reference</label>
                 <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm shadow-sm bg-white" placeholder="e.g. Audit correction, Warehouse damage" />
              </div>
              <div className="space-y-2">
                 <label className="block text-sm font-medium text-gray-700">Notes (Optional)</label>
                 <textarea rows={2} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm resize-none shadow-sm bg-white" placeholder="Additional details..."></textarea>
              </div>
           </div>
           
           <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 flex gap-3 text-blue-800 text-xs">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <div>
                 <p className="font-medium">Backend Sync Note</p>
                 <p className="opacity-90 mt-1">
                   // Future backend:<br/>
                   // Update stock quantity<br/>
                   // Create movement history<br/>
                   // Recalculate inventory valuation
                 </p>
              </div>
           </div>
        </div>

        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-end gap-3 bg-gray-50 mt-auto shrink-0">
          <button onClick={onClose} className="px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 transition-colors">
            Cancel
          </button>
          <button onClick={onClose} className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg shadow-sm hover:bg-blue-700 transition-colors">
            Confirm Adjustment
          </button>
        </div>
      </div>
    </div>
  );
}
