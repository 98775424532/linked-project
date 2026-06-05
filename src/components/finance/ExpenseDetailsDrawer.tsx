import { X, FileText, ArrowDownRight, ArrowUpRight, CheckCircle2, Clock } from 'lucide-react';

export default function ExpenseDetailsDrawer({ isOpen, onClose, data }: any) {
  if (!isOpen) return null;

  const isIncome = data?.entryType === 'Income';

  return (
    <>
      <div className="fixed inset-0 z-40 bg-gray-900/40 backdrop-blur-sm transition-opacity" onClick={onClose} />
      <div className={`fixed inset-y-0 right-0 z-50 w-full max-w-lg bg-[#F9FAFB] shadow-2xl transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200 bg-white shrink-0 shadow-sm">
          <div className="flex items-center gap-3">
             <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${isIncome ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                {isIncome ? <ArrowDownRight className="h-5 w-5" /> : <ArrowUpRight className="h-5 w-5" />}
             </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 tracking-tight">{data?.entryNumber || 'FIN-0000'}</h2>
              <p className="text-sm text-gray-500 font-medium">{data?.entryType} • {data?.category}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-900 rounded-full hover:bg-gray-100 transition-colors">
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
           <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm text-center">
              <span className="text-sm text-gray-500 font-medium">Total Amount</span>
              <p className={`text-4xl font-bold tracking-tight mt-1 ${isIncome ? 'text-green-600' : 'text-gray-900'}`}>
                {isIncome ? '+' : '-'}${data?.amount?.toLocaleString(undefined, { minimumFractionDigits: 2 }) || '0.00'}
              </p>
              
              <div className="mt-4 flex justify-center">
                 <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider ${
                    data?.paymentStatus === 'Paid' ? 'bg-green-50 text-green-700' : 
                    data?.paymentStatus === 'Pending' ? 'bg-yellow-50 text-yellow-700' : 
                    'bg-red-50 text-red-700'
                 }`}>
                   {data?.paymentStatus === 'Paid' ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Clock className="h-3.5 w-3.5" />}
                   {data?.paymentStatus}
                 </span>
              </div>
           </div>

           <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 space-y-4">
              <h3 className="text-sm font-bold text-gray-900 border-b border-gray-100 pb-2 uppercase tracking-wide">Transaction Details</h3>
              <div className="space-y-3 text-sm">
                 <div className="flex justify-between"><span className="text-gray-500">Date</span><span className="font-semibold text-gray-900">{data?.createdAt}</span></div>
                 <div className="flex justify-between"><span className="text-gray-500">Payment Method</span><span className="font-semibold text-gray-900">{data?.paymentMethod}</span></div>
                 <div className="flex justify-between"><span className="text-gray-500">Party / Vendor</span><span className="font-semibold text-gray-900">TechCorp Ltd.</span></div>
                 {data?.referenceModule && (
                    <div className="flex justify-between"><span className="text-gray-500">Reference ({data.referenceModule})</span><span className="font-semibold text-blue-600 cursor-pointer hover:underline">{data.referenceId}</span></div>
                 )}
              </div>
              <div className="pt-3 border-t border-gray-100">
                 <span className="text-gray-500 text-sm block mb-1">Description</span>
                 <p className="text-sm text-gray-800 leading-relaxed">{data?.description || 'No description provided.'}</p>
              </div>
           </div>

           <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-0 overflow-hidden">
             <div className="px-5 py-4 border-b border-gray-200 bg-gray-50">
               <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                 <FileText className="h-4 w-4 text-gray-400" />
                 Attached Documents
               </h3>
             </div>
             <div className="p-5">
               <div className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg bg-gray-50 group hover:border-blue-300 transition-colors cursor-pointer">
                 <div className="p-2 bg-white rounded shadow-sm border border-gray-200 text-blue-500">
                   <FileText className="h-5 w-5" />
                 </div>
                 <div>
                   <p className="text-sm font-medium text-gray-900">Invoice_TechCorp.pdf</p>
                   <p className="text-xs text-gray-500">1.2 MB • PDF</p>
                 </div>
               </div>
             </div>
           </div>
        </div>
      </div>
    </>
  );
}
