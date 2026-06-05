export default function VanDeliveryForm() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">
      <div className="space-y-2 border-l-4 border-blue-500 pl-4 py-1">
         <h4 className="font-semibold text-gray-900 text-sm tracking-tight mb-3">Van Dispatch Details</h4>
         <div className="space-y-4">
           <div className="space-y-1">
              <label className="block text-xs font-medium text-gray-700">Van Number</label>
              <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm shadow-sm" placeholder="e.g. VAN-8422" />
           </div>
           <div className="grid grid-cols-2 gap-4">
             <div className="space-y-1">
               <label className="block text-xs font-medium text-gray-700">Driver Name</label>
               <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm shadow-sm" placeholder="Driver Name" />
             </div>
             <div className="space-y-1">
               <label className="block text-xs font-medium text-gray-700">Driver Phone</label>
               <input type="tel" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm shadow-sm" placeholder="Contact number" />
             </div>
           </div>
         </div>
      </div>
      <div className="space-y-4">
         <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-700">Dispatch Time</label>
            <input type="datetime-local" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm shadow-sm" />
         </div>
         <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-700">Route & Delivery Notes</label>
            <textarea rows={2} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm resize-none shadow-sm" placeholder="Add specific route instructions..."></textarea>
         </div>
      </div>
    </div>
  );
}
