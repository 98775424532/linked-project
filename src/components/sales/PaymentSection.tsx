import { useState } from 'react';

export default function PaymentSection() {
  const [paymentMethod, setPaymentMethod] = useState('Cash');

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Payment Method</label>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {['Cash', 'UPI', 'Card', 'Bank Transfer', 'Credit'].map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => setPaymentMethod(method)}
                  className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors ${
                    paymentMethod === method 
                      ? 'bg-blue-50 border-blue-600 text-blue-700 ring-1 ring-blue-600' 
                      : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {method}
                </button>
              ))}
            </div>
          </div>
          
          {(paymentMethod === 'UPI' || paymentMethod === 'Card' || paymentMethod === 'Bank Transfer') && (
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Transaction Reference</label>
              <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm shadow-sm" placeholder="Ref/Txn ID" />
            </div>
          )}
        </div>

        <div className="space-y-4 bg-gray-50 p-4 rounded-xl border border-gray-200 shadow-inner">
           <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">Paid Amount</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                <input type="number" min="0" step="0.01" className="w-full pl-7 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm shadow-sm bg-white" placeholder="0.00" />
              </div>
           </div>
           <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">Balance Amount</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">$</span>
                <input type="number" min="0" step="0.01" readOnly className="w-full pl-7 pr-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-500 outline-none text-sm shadow-sm font-mono" value="0.00" />
              </div>
           </div>
        </div>
      </div>
      
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Payment Notes</label>
        <textarea rows={1} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm resize-none shadow-sm" placeholder="Add payment related remarks..."></textarea>
      </div>
    </div>
  );
}
