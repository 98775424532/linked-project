import { X, Plus, Trash2 } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function PurchaseForm({ isOpen, onClose, onAddVendor, initialData }: any) {
  if (!isOpen) return null;

  const [products, setProducts] = useState([
    { id: 1, name: '', sku: '', qty: 1, price: 0, tax: 0, discount: 0 }
  ]);

  useEffect(() => {
    if (initialData && initialData.items && initialData.items.length > 0) {
      setProducts(initialData.items.map((item: any, index: number) => ({
        id: Date.now() + index,
        name: item.productName || '',
        sku: item.sku || '',
        qty: item.quantity || 1,
        price: item.unitPrice || 0,
        tax: item.taxPercent || 0,
        discount: item.discount || 0
      })));
    } else {
      // Reset if no initial data to clear out past state
      setProducts([{ id: 1, name: '', sku: '', qty: 1, price: 0, tax: 0, discount: 0 }]);
    }
  }, [initialData, isOpen]);

  const addProduct = () => {
    setProducts([...products, { id: Date.now(), name: '', sku: '', qty: 1, price: 0, tax: 0, discount: 0 }]);
  };

  const removeProduct = (id: number) => {
    if (products.length > 1) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const calculateSubtotal = () => {
    return products.reduce((acc, curr) => acc + (curr.qty * curr.price), 0);
  };
  
  const calculateTax = () => {
    return products.reduce((acc, curr) => acc + ((curr.qty * curr.price) * (curr.tax / 100)), 0);
  };
  
  const calculateDiscount = () => {
    return products.reduce((acc, curr) => acc + curr.discount, 0);
  };

  const calculateTotal = () => {
    return calculateSubtotal() + calculateTax() - calculateDiscount();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-gray-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-6xl max-h-full overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 shrink-0">
          <h2 className="text-lg font-semibold text-gray-900">New Purchase Order</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 scrollbar-thin">
          <form className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">PO Number</label>
                <input type="text" defaultValue="PO-2026-004" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none text-sm bg-gray-50 font-mono text-gray-500" readOnly />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Vendor <span className="text-red-500">*</span></label>
                <div className="flex gap-2">
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none text-sm bg-white">
                    <option value="">Select Vendor</option>
                    <option value="1">Tech Supplies Pvt Ltd</option>
                    <option value="2">Office Furniture Co</option>
                    <option value="3">Global Electronics</option>
                  </select>
                  <button type="button" onClick={onAddVendor} className="px-3 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 border border-gray-300 transition-colors shrink-0" title="Add New Vendor">
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Order Date <span className="text-red-500">*</span></label>
                <input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none text-sm" />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Expected Delivery</label>
                <input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none text-sm" />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none text-sm bg-white">
                  <option>Draft</option>
                  <option>Sent</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Payment Status</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none text-sm bg-white">
                  <option>Pending Payment</option>
                  <option>Payment Done</option>
                </select>
              </div>
            </div>

            <div>
              <h3 className="text-base font-semibold text-gray-900 mb-4">Line Items</h3>
              <div className="overflow-x-auto rounded-lg border border-gray-200 shadow-sm">
                <table className="w-full text-sm text-left">
                  <thead className="bg-gray-50 text-gray-500 font-medium">
                    <tr>
                      <th className="px-4 py-3 border-b">Product Name</th>
                      <th className="px-4 py-3 border-b w-32 hidden sm:table-cell">SKU</th>
                      <th className="px-4 py-3 border-b w-24">Qty</th>
                      <th className="px-4 py-3 border-b w-32">Unit Price</th>
                      <th className="px-4 py-3 border-b w-24 hidden md:table-cell">Tax %</th>
                      <th className="px-4 py-3 border-b w-24 hidden md:table-cell">Discount</th>
                      <th className="px-4 py-3 border-b w-32">Subtotal</th>
                      <th className="px-4 py-3 border-b w-16"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 bg-white">
                    {products.map((p, i) => (
                      <tr key={p.id}>
                        <td className="p-2">
                          <input type="text" value={p.name} onChange={(e) => {
                            const newP = [...products]; newP[i].name = e.target.value; setProducts(newP);
                          }} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-600 outline-none text-sm" placeholder="Product name" />
                        </td>
                        <td className="p-2 hidden sm:table-cell">
                          <input type="text" value={p.sku} onChange={(e) => {
                            const newP = [...products]; newP[i].sku = e.target.value; setProducts(newP);
                          }} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-600 outline-none text-sm" placeholder="SKU" />
                        </td>
                        <td className="p-2"><input type="number" min="1" value={p.qty} onChange={(e) => {
                          const newP = [...products]; newP[i].qty = Number(e.target.value); setProducts(newP);
                        }} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-600 outline-none text-sm" /></td>
                        <td className="p-2"><input type="number" min="0" value={p.price} onChange={(e) => {
                          const newP = [...products]; newP[i].price = Number(e.target.value); setProducts(newP);
                        }} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-600 outline-none text-sm" /></td>
                        <td className="p-2 hidden md:table-cell"><input type="number" min="0" value={p.tax} onChange={(e) => {
                          const newP = [...products]; newP[i].tax = Number(e.target.value); setProducts(newP);
                        }} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-600 outline-none text-sm" /></td>
                        <td className="p-2 hidden md:table-cell"><input type="number" min="0" value={p.discount} onChange={(e) => {
                          const newP = [...products]; newP[i].discount = Number(e.target.value); setProducts(newP);
                        }} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-600 outline-none text-sm" /></td>
                        <td className="px-4 py-2 font-medium text-gray-900">${((p.qty * p.price) + (p.qty * p.price * p.tax / 100) - p.discount).toFixed(2)}</td>
                        <td className="px-4 py-2 text-center">
                          <button type="button" onClick={() => removeProduct(p.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors disabled:opacity-50" disabled={products.length <= 1}>
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="bg-gray-50 px-4 py-3 border-t border-gray-200">
                  <button type="button" onClick={addProduct} className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors">
                    <Plus className="h-4 w-4 mr-1" /> Add Product Row
                  </button>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col lg:flex-row gap-8 justify-between items-start pt-4">
              <div className="w-full lg:w-1/2 space-y-2">
                <label className="block text-sm font-medium text-gray-700">Internal Notes</label>
                <textarea rows={5} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-blue-600 outline-none text-sm resize-none" placeholder="Add any notes here..."></textarea>
              </div>
              
              <div className="w-full lg:w-[360px] rounded-xl border border-gray-200 bg-gray-50 p-5 space-y-3 shadow-sm shrink-0">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 font-medium">Subtotal</span>
                  <span className="font-semibold text-gray-900">${calculateSubtotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 font-medium">Tax</span>
                  <span className="font-semibold text-gray-900">${calculateTax().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-red-600">
                  <span className="font-medium">Discount</span>
                  <span className="font-semibold">-${calculateDiscount().toFixed(2)}</span>
                </div>
                <div className="pt-4 mt-2 border-t border-gray-200 flex justify-between items-center">
                  <span className="text-base font-semibold text-gray-900">Grand Total</span>
                  <span className="text-2xl font-bold text-gray-900 tracking-tight">${calculateTotal().toFixed(2)}</span>
                </div>
              </div>
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-end gap-3 bg-gray-50 shrink-0">
          <button onClick={onClose} className="px-4 py-2 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 transition-colors">
            Cancel
          </button>
          <button className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg shadow-sm hover:bg-blue-700 transition-colors">
            Save Purchase Order
          </button>
        </div>
      </div>
    </div>
  );
}
