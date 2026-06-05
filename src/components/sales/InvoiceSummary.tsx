import { FileText, Printer, Download } from 'lucide-react';

export default function InvoiceSummary({ invoiceData }: any) {
  // Placeholder logic for invoice summary card 
  // Typically used when viewing an existing order and an invoice has been requested or generated
  return (
    <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm mt-6">
      <div className="flex items-start justify-between border-b border-gray-200 pb-4 mb-4">
        <div>
           <h3 className="text-lg font-bold text-gray-900">Invoice {invoiceData?.invoiceNumber || '#INV-PENDING'}</h3>
           <p className="text-sm text-gray-500 mt-1">Date: {invoiceData?.invoiceDate || 'N/A'}</p>
        </div>
        <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${
          invoiceData?.paymentStatus === 'Paid' ? 'bg-green-50 text-green-700 ring-green-600/20' : 
          'bg-yellow-50 text-yellow-800 ring-yellow-600/20'
        }`}>
          {invoiceData?.paymentStatus || 'Pending'}
        </span>
      </div>
      
      <div className="space-y-2 text-sm mb-6">
         <div className="flex justify-between text-gray-600">
           <span>Customer</span>
           <span className="font-semibold text-gray-900">{invoiceData?.customerName || 'N/A'}</span>
         </div>
         <div className="flex justify-between text-gray-600">
           <span>Sales Total</span>
           <span>${invoiceData?.salesTotal?.toFixed(2) || '0.00'}</span>
         </div>
         <div className="flex justify-between text-gray-600">
           <span>Tax</span>
           <span>${invoiceData?.tax?.toFixed(2) || '0.00'}</span>
         </div>
         <div className="flex justify-between border-t border-gray-100 pt-2 mt-2">
           <span className="font-bold text-gray-900">Grand Total</span>
           <span className="font-bold text-blue-600 text-lg">${invoiceData?.grandTotal?.toFixed(2) || '0.00'}</span>
         </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-3">
         <button className="w-full sm:flex-1 inline-flex justify-center items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-sm text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
            <Download className="h-4 w-4" /> Download
         </button>
         <button className="w-full sm:flex-1 inline-flex justify-center items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-sm text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
            <Printer className="h-4 w-4" /> Print
         </button>
         <button className="w-full sm:flex-1 inline-flex justify-center items-center gap-2 px-4 py-2 bg-blue-600 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white hover:bg-blue-700 transition-colors">
            <FileText className="h-4 w-4" /> Gen PDF
         </button>
      </div>
    </div>
  );
}
