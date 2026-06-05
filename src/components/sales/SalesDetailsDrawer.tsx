import { X, Clock } from 'lucide-react';
import SalesStatusBadge from './SalesStatusBadge';
import InvoiceSummary from './InvoiceSummary';

export default function SalesDetailsDrawer({ isOpen, onClose, data }: any) {
  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-40 bg-gray-900/40 backdrop-blur-sm transition-opacity" onClick={onClose} />
      <div className={`fixed inset-y-0 right-0 z-50 w-full max-w-2xl bg-[#F9FAFB] shadow-2xl transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200 bg-white shrink-0 shadow-sm">
          <div>
            <h2 className="text-xl font-bold text-gray-900 tracking-tight">{data?.salesOrderNumber || 'Sales Details'}</h2>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <span className="text-sm font-medium text-gray-500">{data?.salesDate || 'N/A'}</span>
              <div className="h-4 w-px bg-gray-300 hidden sm:block"></div>
              <SalesStatusBadge status={data?.salesType || 'Direct Sale'} />
              <SalesStatusBadge status={data?.paymentStatus || 'Pending'} />
              <SalesStatusBadge status={data?.deliveryStatus || 'Pending'} />
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-900 rounded-full hover:bg-gray-100 transition-colors">
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Customer Information</h3>
              <p className="text-base font-semibold text-gray-900">{data?.customerName || 'Walk-in Customer'}</p>
            </div>
            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Delivery Information</h3>
              <p className="text-sm font-semibold text-gray-900">{data?.deliveryMethod || 'N/A'}</p>
              {data?.deliveryMethod === 'Van Delivery' && (
                <p className="text-sm text-gray-500 mt-1">Van: VAN-102 | Driver: Mark S.</p>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
             <div className="px-5 py-4 border-b border-gray-200">
               <h3 className="text-lg font-semibold text-gray-900">Products Sold</h3>
             </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-200">
                  <tr>
                    <th className="px-5 py-3">Item Name</th>
                    <th className="px-5 py-3 text-center">Qty</th>
                    <th className="px-5 py-3 text-right">Rate</th>
                    <th className="px-5 py-3 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4">
                       <p className="font-semibold text-gray-900">Sample Product A</p>
                    </td>
                    <td className="px-5 py-4 text-center font-medium">1</td>
                    <td className="px-5 py-4 text-right text-gray-500">${data?.totalAmount?.toFixed(2) || '0.00'}</td>
                    <td className="px-5 py-4 text-right font-semibold text-gray-900">${data?.totalAmount?.toFixed(2) || '0.00'}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="px-5 py-4 border-t border-gray-200 bg-gray-50 flex justify-end">
               <div className="flex gap-4 items-center">
                  <span className="text-gray-500 font-medium">Total Received: <span className="text-green-600 font-semibold">${data?.totalAmount?.toFixed(2)}</span></span>
               </div>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
             <h3 className="text-lg font-semibold text-gray-900 mb-6">Sales Timeline</h3>
             <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent">
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-blue-100 text-blue-600 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow sm:shadow-md z-10">
                  <Clock className="w-5 h-5"/>
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded border border-gray-200 shadow-sm">
                  <div className="flex items-center justify-between space-x-2 mb-1">
                    <div className="font-bold text-gray-900">Sale Confirmed</div>
                    <time className="font-medium text-xs text-blue-600">Today</time>
                  </div>
                  <div className="text-sm text-gray-500">System</div>
                </div>
              </div>
            </div>
          </div>

          <InvoiceSummary invoiceData={{
             invoiceNumber: `INV-${data?.salesOrderNumber || '001'}`,
             invoiceDate: data?.salesDate,
             customerName: data?.customerName,
             paymentStatus: data?.paymentStatus,
             salesTotal: data?.totalAmount,
             tax: 0,
             grandTotal: data?.totalAmount
          }} />

        </div>
      </div>
    </>
  );
}
