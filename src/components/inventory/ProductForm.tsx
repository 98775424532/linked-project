import { X } from 'lucide-react';
import { useState } from 'react';

export default function ProductForm({ isOpen, onClose }: any) {
  if (!isOpen) return null;

  const [hasExpiry, setHasExpiry] = useState(false);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl overflow-hidden flex flex-col max-h-full">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-white shrink-0">
          <h2 className="text-lg font-semibold text-gray-900">Create New Product</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 scrollbar-thin bg-gray-50/30">
           <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
             {/* General Info */}
             <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">General Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Product Name <span className="text-red-500">*</span></label>
                    <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm bg-white" placeholder="e.g. Wireless Keyboard" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                       <label className="block text-sm font-medium text-gray-700">SKU <span className="text-red-500">*</span></label>
                       <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm bg-white" placeholder="e.g. KB-W-001" />
                     </div>
                     <div className="space-y-2">
                       <label className="block text-sm font-medium text-gray-700">Barcode</label>
                       <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm bg-white" placeholder="Scan or enter" />
                     </div>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Category <span className="text-red-500">*</span></label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm bg-white">
                      <option>Electronics</option>
                      <option>Furniture</option>
                      <option>Stationery</option>
                      <option>Food & Beverages</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Brand / Manufacturer</label>
                    <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm bg-white" placeholder="e.g. TechCorp" />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700">Description</label>
                    <textarea rows={2} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm bg-white resize-none" placeholder="Product description..."></textarea>
                  </div>
                </div>
             </div>

             {/* Pricing & Cost */}
             <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">Pricing & Costing</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                   <div className="space-y-2">
                     <label className="block text-sm font-medium text-gray-700">Purchase Price (Cost) <span className="text-red-500">*</span></label>
                     <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                        <input type="number" min="0" step="0.01" className="w-full pl-7 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm bg-white" placeholder="0.00" />
                     </div>
                   </div>
                   <div className="space-y-2">
                     <label className="block text-sm font-medium text-gray-700">Selling Price <span className="text-red-500">*</span></label>
                     <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                        <input type="number" min="0" step="0.01" className="w-full pl-7 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm bg-white" placeholder="0.00" />
                     </div>
                   </div>
                   <div className="space-y-2">
                     <label className="block text-sm font-medium text-gray-700">MRP</label>
                     <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                        <input type="number" min="0" step="0.01" className="w-full pl-7 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm bg-white" placeholder="0.00" />
                     </div>
                   </div>
                   <div className="space-y-2">
                     <label className="block text-sm font-medium text-gray-700">Tax (%)</label>
                     <input type="number" min="0" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm bg-white" placeholder="10" />
                   </div>
                </div>
             </div>

             {/* Inventory Settings */}
             <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500">Inventory & Tracking</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="space-y-2">
                     <label className="block text-sm font-medium text-gray-700">Unit Type</label>
                     <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm bg-white">
                        <option>Nos (Numbers)</option>
                        <option>Kgs (Kilograms)</option>
                        <option>Ltrs (Liters)</option>
                        <option>Boxes</option>
                     </select>
                  </div>
                  <div className="space-y-2">
                     <label className="block text-sm font-medium text-gray-700">Min. Stock Level</label>
                     <input type="number" min="0" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm bg-white" placeholder="e.g. 10" />
                  </div>
                  <div className="space-y-2">
                     <label className="block text-sm font-medium text-gray-700">Max. Stock Level</label>
                     <input type="number" min="0" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm bg-white" placeholder="e.g. 500" />
                  </div>
                  <div className="space-y-2">
                     <label className="block text-sm font-medium text-gray-700">Valuation Method</label>
                     <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm bg-white">
                        <option>FIFO</option>
                        <option>LIFO</option>
                        <option>Average Costing</option>
                     </select>
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-100">
                   <div className="flex items-center gap-2">
                     <input type="checkbox" id="hasExpiry" className="rounded border-gray-300 text-blue-600 focus:ring-blue-600 h-4 w-4" checked={hasExpiry} onChange={e => setHasExpiry(e.target.checked)} />
                     <label htmlFor="hasExpiry" className="text-sm font-medium text-gray-700 select-none">Product has Expiry / Shelf Life</label>
                   </div>
                </div>

                {hasExpiry && (
                   <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                     <div className="space-y-2">
                       <label className="block text-sm font-medium text-gray-700">Manufacturing Date</label>
                       <input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm bg-white" />
                     </div>
                     <div className="space-y-2">
                       <label className="block text-sm font-medium text-gray-700">Expiry Date</label>
                       <input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm bg-white" />
                     </div>
                     <div className="space-y-2">
                       <label className="block text-sm font-medium text-gray-700">Batch Number</label>
                       <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm bg-white" placeholder="BATCH-" />
                     </div>
                   </div>
                )}
             </div>

             {/* Warehouse Preparation */}
             <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-500 flex items-center justify-between">
                   Warehouse Storage
                   <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded border border-blue-100 font-medium normal-case">Future Implementation</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 opacity-60 pointer-events-none">
                  <div className="space-y-2">
                     <label className="block text-sm font-medium text-gray-700">Warehouse</label>
                     <select className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none text-sm bg-gray-50" disabled>
                        <option>Main Warehouse</option>
                     </select>
                  </div>
                  <div className="space-y-2">
                     <label className="block text-sm font-medium text-gray-700">Location</label>
                     <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none text-sm bg-gray-50" placeholder="Zone A" disabled />
                  </div>
                  <div className="space-y-2">
                     <label className="block text-sm font-medium text-gray-700">Rack #</label>
                     <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none text-sm bg-gray-50" placeholder="R-12" disabled />
                  </div>
                  <div className="space-y-2">
                     <label className="block text-sm font-medium text-gray-700">Bin #</label>
                     <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none text-sm bg-gray-50" placeholder="B-04" disabled />
                  </div>
                </div>
             </div>

           </form>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-end gap-3 bg-gray-50 shrink-0">
          <button type="button" onClick={onClose} className="px-5 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-xl shadow-sm hover:bg-gray-50 transition-colors">
            Cancel
          </button>
          <button type="button" className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-xl shadow-sm hover:bg-blue-700 transition-colors" onClick={() => {
             // Future backend integration:
             // Validate and create product
             onClose();
          }}>
            Save Product
          </button>
        </div>
      </div>
    </div>
  );
}
