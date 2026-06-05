import { X, FileText, Printer, Download, Clock } from 'lucide-react';
import PurchaseStatusBadge from './PurchaseStatusBadge';

export default function PurchaseDetailsDrawer({ isOpen, onClose, data }: any) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-40 bg-gray-900/40 backdrop-blur-sm transition-opacity" onClick={onClose} />
      
      {/* Drawer */}
      <div className={`fixed inset-y-0 right-0 z-50 w-full max-w-2xl bg-[#F9FAFB] shadow-2xl transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200 bg-white shrink-0 shadow-sm">
          <div>
            <h2 className="text-xl font-bold text-gray-900 tracking-tight">{data?.poNumber || 'PO Details'}</h2>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <span className="text-sm font-medium text-gray-500">{data?.orderDate || 'N/A'}</span>
              <div className="h-4 w-px bg-gray-300 hidden sm:block"></div>
              <PurchaseStatusBadge status={data?.status || 'Draft'} />
              <PurchaseStatusBadge status={data?.paymentStatus || 'Pending Payment'} />
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-900 rounded-full hover:bg-gray-100 transition-colors">
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* Vendor & Invoice Synopsis */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Vendor Information</h3>
              <p className="text-base font-semibold text-gray-900">{data?.vendorName || 'Unknown Vendor'}</p>
              <p className="text-sm text-gray-500 mt-1">contact@vendor.com</p>
              <p className="text-sm text-gray-500">+1 (555) 123-4567</p>
            </div>
            <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Order Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Expected Delivery:</span> <span className="font-medium text-gray-900">{data?.expectedDate || 'N/A'}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Payment Terms:</span> <span className="font-medium text-gray-900">Net 30</span></div>
                <div className="flex justify-between mt-3 pt-3 border-t border-gray-100"><span className="font-semibold text-gray-900">Total Amount:</span> <span className="font-bold text-blue-600 text-lg">${data?.totalAmount?.toFixed(2) || '0.00'}</span></div>
              </div>
            </div>
          </div>

          {/* Action Strip (Invoice Summary Section Requirement) */}
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <button className="w-full sm:flex-1 inline-flex justify-center items-center gap-2 px-4 py-2.5 bg-white border border-gray-300 rounded-lg shadow-sm text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
              <Download className="h-4 w-4" /> Download PDF
            </button>
            <button className="w-full sm:flex-1 inline-flex justify-center items-center gap-2 px-4 py-2.5 bg-white border border-gray-300 rounded-lg shadow-sm text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
              <Printer className="h-4 w-4" /> Print PO
            </button>
            <button className="w-full sm:flex-1 inline-flex justify-center items-center gap-2 px-4 py-2.5 bg-blue-600 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white hover:bg-blue-700 transition-colors">
              <FileText className="h-4 w-4" /> Generate Invoice
            </button>
          </div>

          {/* Items */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
             <div className="px-5 py-4 border-b border-gray-200">
               <h3 className="text-lg font-semibold text-gray-900">Line Items</h3>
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
                       <p className="font-semibold text-gray-900">Wireless Mouse MX</p>
                       <p className="text-xs text-gray-500 mt-0.5">SKU: WM-001</p>
                    </td>
                    <td className="px-5 py-4 text-center font-medium">50</td>
                    <td className="px-5 py-4 text-right text-gray-500">$25.00</td>
                    <td className="px-5 py-4 text-right font-semibold text-gray-900">$1,250.00</td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4">
                       <p className="font-semibold text-gray-900">Mechanical Keyboard Pro</p>
                       <p className="text-xs text-gray-500 mt-0.5">SKU: MK-024</p>
                    </td>
                    <td className="px-5 py-4 text-center font-medium">20</td>
                    <td className="px-5 py-4 text-right text-gray-500">$85.00</td>
                    <td className="px-5 py-4 text-right font-semibold text-gray-900">$1,700.00</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Timeline / Activity */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">Activity Timeline</h3>
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent">
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-blue-100 text-blue-600 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow sm:shadow-md z-10">
                  <Clock className="w-5 h-5"/>
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded border border-gray-200 shadow-sm">
                  <div className="flex items-center justify-between space-x-2 mb-1">
                    <div className="font-bold text-gray-900">PO Created</div>
                    <time className="font-medium text-xs text-blue-600">Today, 10:30 AM</time>
                  </div>
                  <div className="text-sm text-gray-500">Created by Admin User</div>
                </div>
              </div>

               <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-gray-100 text-gray-400 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <Clock className="w-5 h-5"/>
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded border border-gray-100 opacity-60">
                  <div className="flex items-center justify-between space-x-2 mb-1">
                    <div className="font-bold text-gray-500">Sent to Vendor</div>
                    <time className="font-medium text-xs text-gray-400">Pending</time>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
