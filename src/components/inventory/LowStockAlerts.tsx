import { AlertTriangle, TrendingDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function LowStockAlerts() {
  const navigate = useNavigate();
  
  const alerts = [
    { id: 1, name: 'Sample Product B', current: 5, min: 20, level: 'Critical' },
    { id: 2, name: 'Desk Chair Ergonomic', current: 0, min: 10, level: 'Out Of Stock' },
    { id: 3, name: 'Premium Copy Paper A4', current: 15, min: 50, level: 'Low' },
  ];

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-0 overflow-hidden">
       <div className="p-5 border-b border-gray-200 flex items-center justify-between bg-white">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-red-50 text-red-600 rounded-lg">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 tracking-tight">Low Stock Alerts</h3>
          </div>
          <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded-full">{alerts.length} Items</span>
       </div>
       <div className="divide-y divide-gray-100">
         {alerts.map(alert => (
            <div key={alert.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-gray-50 transition-colors group">
               <div>
                  <h4 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">{alert.name}</h4>
                  <div className="flex items-center gap-3 mt-1.5">
                     <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${
                        alert.level === 'Out Of Stock' ? 'bg-red-100 text-red-700' : 
                        alert.level === 'Critical' ? 'bg-orange-100 text-orange-700' : 
                        'bg-yellow-100 text-yellow-800'
                     }`}>
                        {alert.level}
                     </span>
                     <span className="text-sm text-gray-500 flex items-center gap-1">
                        <TrendingDown className="h-3.5 w-3.5 text-gray-400" />
                        Min required: {alert.min}
                     </span>
                  </div>
               </div>
               <div className="flex items-center justify-between sm:justify-end gap-5">
                  <div className="text-right">
                    <p className="text-xs text-gray-500 font-medium">Current Stock</p>
                    <p className={`text-xl font-bold ${alert.current === 0 ? 'text-red-600' : 'text-gray-900'}`}>{alert.current}</p>
                  </div>
                  <button 
                    onClick={() => navigate(`/purchases?action=create_po&productName=${encodeURIComponent(alert.name)}&minStock=${alert.min}&costPrice=${(alert as any).costPrice || 0}&tax=${(alert as any).tax || 0}`)}
                    className="px-3 py-1.5 text-xs font-semibold text-blue-600 border border-blue-200 bg-blue-50 hover:bg-blue-100 hover:border-blue-300 rounded-lg transition-colors shrink-0 whitespace-nowrap"
                  >
                    Reorder Now
                  </button>
               </div>
            </div>
         ))}
       </div>
    </div>
  );
}
