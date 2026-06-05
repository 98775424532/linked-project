export default function DeliverySection({ salesType }: { salesType: string }) {
  if (salesType === 'Online Order') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-4 p-4 border border-blue-100 rounded-xl bg-blue-50/50">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Order Link / Ref</label>
          <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm shadow-sm bg-white" placeholder="https://" />
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Courier Partner</label>
          <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm shadow-sm bg-white">
            <option>FedEx</option>
            <option>UPS</option>
            <option>DHL</option>
            <option>Local Post</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Tracking Number</label>
          <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm shadow-sm bg-white" placeholder="TRK-" />
        </div>
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Shipping Charge</label>
          <input type="number" min="0" step="0.01" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm shadow-sm bg-white" placeholder="0.00" />
        </div>
      </div>
    );
  }

  return null;
}
