import { X, CheckCircle2 } from 'lucide-react';
import { receivePurchaseOrder } from '../../services/purchaseService';
import { useState } from 'react';

export default function GoodsReceiveModal({ isOpen, onClose, data }: any) {
  if (!isOpen) return null;
  const [isReceiving, setIsReceiving] = useState(false);

  const handleReceive = async () => {
    setIsReceiving(true);
    // Future Backend Integration:
    // Trigger inventory stock update API
    // Create inventory movement history
    // Update purchase status to RECEIVED
    await receivePurchaseOrder(data?.poNumber);
    setIsReceiving(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden flex flex-col transform transition-all">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 bg-white">
          <h2 className="text-lg font-semibold text-gray-900">Receive Goods</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>
        
        <div className="p-6">
          <div className="flex items-center justify-center h-14 w-14 rounded-full bg-green-100 border-4 border-green-50 mb-5 mx-auto">
            <CheckCircle2 className="h-7 w-7 text-green-600" />
          </div>
          <h3 className="text-center text-lg font-semibold text-gray-900 mb-2">Confirm Goods Receipt</h3>
          <p className="text-center text-sm text-gray-500 mb-6 px-4">
            Are you sure you want to mark purchase order <span className="font-semibold text-gray-900">{data?.poNumber}</span> as received?
          </p>
          
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-sm text-blue-800">
            <strong className="block mb-2 font-semibold">Workflow Actions:</strong>
            <ul className="list-disc pl-5 space-y-1.5 text-blue-700">
              <li>Status will be updated to <strong>Received</strong></li>
              <li>Inventory stock levels will be incremented securely</li>
              <li>An inventory movement log will be recorded</li>
            </ul>
          </div>
        </div>
        
        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-end gap-3 bg-gray-50">
          <button onClick={onClose} disabled={isReceiving} className="px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 transition-colors disabled:opacity-50">
            Cancel
          </button>
          <button onClick={handleReceive} disabled={isReceiving} className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-green-600 rounded-lg shadow-sm hover:bg-green-700 transition-colors disabled:opacity-50">
            {isReceiving ? (
              <>
                 <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                 Processing...
              </>
            ) : (
               'Confirm Receipt'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
