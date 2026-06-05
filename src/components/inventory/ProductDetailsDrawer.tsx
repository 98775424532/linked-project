import { X, Box, Activity, DollarSign, FileText } from 'lucide-react';
import StockMovementTable from './StockMovementTable';

export default function ProductDetailsDrawer({ isOpen, onClose, data }: any) {
  if (!isOpen) return null;

  const mockMovements = [
    { movementId: 'MOV-001', productName: data?.productName, movementType: 'Purchase IN', quantity: 50, referenceId: 'PO-2026-001', sourceModule: 'Purchase', createdAt: '2026-05-28', createdBy: 'System' },
    { movementId: 'MOV-002', productName: data?.productName, movementType: 'Sales OUT', quantity: -5, referenceId: 'SO-2026-084', sourceModule: 'Sales', createdAt: '2026-05-29', createdBy: 'Jane Doe' },
  ];

  return (
    <>
      <div className="fixed inset-0 z-40 bg-gray-900/40 backdrop-blur-sm transition-opacity" onClick={onClose} />
      <div className={`fixed inset-y-0 right-0 z-50 w-full max-w-4xl bg-[#F9FAFB] shadow-2xl transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200 bg-white shrink-0 shadow-sm">
          <div className="flex items-center gap-3">
             <div className="h-10 w-10 bg-gray-100 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400">
                <Box className="h-5 w-5" />
             </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 tracking-tight">{data?.productName || 'Product Details'}</h2>
              <p className="text-sm text-gray-500 font-medium">SKU: {data?.sku || 'N/A'}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-900 rounded-full hover:bg-gray-100 transition-colors">
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
               <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">Current Stock</h3>
               <p className="text-3xl font-bold text-gray-900">{data?.currentStock || 0} <span className="text-base font-normal text-gray-500">{data?.unit || 'Nos'}</span></p>
               <p className="text-xs text-green-600 font-medium mt-2">Available for sales</p>
             </div>
             <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
               <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">Cost Price (Avg)</h3>
               <p className="text-3xl font-bold text-gray-900">${data?.costPrice?.toFixed(2) || '0.00'}</p>
               <p className="text-xs text-gray-500 font-medium mt-2">Valuation: {data?.valuationMethod || 'FIFO'}</p>
             </div>
             <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-center gap-3">
                <button className="w-full inline-flex justify-center items-center gap-2 px-4 py-2 bg-blue-50 border border-blue-200 rounded-lg text-sm font-semibold text-blue-700 hover:bg-blue-100 transition-colors">
                  <Activity className="h-4 w-4" /> Adjust Stock
                </button>
                <div className="w-full inline-flex justify-center items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer">
                   PO History & Sales History
                </div>
             </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
             <div className="px-5 py-4 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
               <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                 <Activity className="h-5 w-5 text-gray-400" />
                 Recent Stock Movements
               </h3>
               <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider bg-white px-2 py-1 rounded border border-gray-200">
                 // Future backend: Sync history
               </span>
             </div>
             <div className="p-0 border-none">
                 <StockMovementTable data={mockMovements} />
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 space-y-4">
                <h3 className="text-base font-semibold text-gray-900 border-b border-gray-100 pb-2">Technical Details</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                   <div><p className="text-gray-500 mb-0.5">Category</p><p className="font-semibold text-gray-900">{data?.category || 'N/A'}</p></div>
                   <div><p className="text-gray-500 mb-0.5">Selling Price</p><p className="font-semibold text-gray-900">${data?.sellingPrice?.toFixed(2) || '0.00'}</p></div>
                   <div><p className="text-gray-500 mb-0.5">MRP</p><p className="font-semibold text-gray-900">${data?.mrp?.toFixed(2) || '0.00'}</p></div>
                   <div><p className="text-gray-500 mb-0.5">Tax</p><p className="font-semibold text-gray-900">{data?.tax || 0}%</p></div>
                   <div><p className="text-gray-500 mb-0.5">Min Stock</p><p className="font-semibold text-gray-900">{data?.minimumStock || 0}</p></div>
                   <div><p className="text-gray-500 mb-0.5">Max Stock</p><p className="font-semibold text-gray-900">{data?.maximumStock || 0}</p></div>
                </div>
             </div>

             <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 space-y-4">
                <h3 className="text-base font-semibold text-gray-900 border-b border-gray-100 pb-2">Expiry & Storage</h3>
                {data?.hasExpiry ? (
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div><p className="text-gray-500 mb-0.5">Status</p><p className="font-semibold text-yellow-600">{data?.expiryStatus}</p></div>
                    <div><p className="text-gray-500 mb-0.5">Batch No</p><p className="font-semibold text-gray-900">{data?.batchNumber}</p></div>
                    <div><p className="text-gray-500 mb-0.5">Mfg Date</p><p className="font-semibold text-gray-900">{data?.manufacturingDate}</p></div>
                    <div><p className="text-gray-500 mb-0.5">Expiry Date</p><p className="font-semibold text-gray-900">{data?.expiryDate}</p></div>
                  </div>
                ) : (
                  <div className="text-sm text-gray-500 py-2">No expiry tracking enabled for this product.</div>
                )}
                
                <div className="mt-4 pt-4 border-t border-gray-100">
                   <p className="text-gray-500 text-sm mb-2">Location</p>
                   <p className="text-sm font-semibold text-gray-900">{data?.warehouseLocation || 'Main Warehouse > Zone A > Rack 12'}</p>
                </div>
             </div>
          </div>

        </div>
      </div>
    </>
  );
}
