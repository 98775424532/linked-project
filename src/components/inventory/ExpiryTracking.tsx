import { Clock } from 'lucide-react';

export default function ExpiryTracking() {
  const expiringItems = [
    { id: 1, name: 'Organic Coffee Beans', batch: 'BCH-8442', expiry: '2026-06-15', status: 'Near Expiry' },
    { id: 2, name: 'Almond Milk 1L', batch: 'BCH-9110', expiry: '2026-05-25', status: 'Expired' },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-0 overflow-hidden">
       <div className="p-5 border-b border-gray-200 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-orange-50 text-orange-600 rounded-lg">
              <Clock className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 tracking-tight">Expiry Tracking</h3>
          </div>
          <span className="bg-orange-100 text-orange-700 text-xs font-bold px-2 py-1 rounded-full">{expiringItems.length} Tracking</span>
       </div>
       <div className="divide-y divide-gray-100">
         {expiringItems.map(item => (
            <div key={item.id} className="p-4 hover:bg-gray-50 transition-colors flex justify-between items-center group">
               <div>
                  <h4 className="font-semibold text-gray-900 text-sm group-hover:text-blue-600 transition-colors">{item.name}</h4>
                  <p className="text-xs text-gray-500 mt-0.5">Batch: {item.batch}</p>
               </div>
               <div className="text-right">
                  <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider mb-1 ${
                     item.status === 'Expired' ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {item.status}
                  </span>
                  <p className="text-xs font-medium text-gray-900 block">{item.expiry}</p>
               </div>
            </div>
         ))}
       </div>
    </div>
  );
}
