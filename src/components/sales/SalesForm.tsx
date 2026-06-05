import { X, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import POSBilling from './POSBilling';
import VanDeliveryForm from './VanDeliveryForm';
import DeliverySection from './DeliverySection';
import PaymentSection from './PaymentSection';

export default function SalesForm({ isOpen, onClose, onAddCustomer }: any) {
  if (!isOpen) return null;

  const [salesType, setSalesType] = useState('Retail Sale');
  const [deliveryMethod, setDeliveryMethod] = useState('Customer Pickup');
  
  const [products, setProducts] = useState([
    { id: 1, name: '', sku: '', avail: 100, qty: 1, price: 0, tax: 0, discount: 0 }
  ]);

  const addProduct = () => {
    setProducts([...products, { id: Date.now(), name: '', sku: '', avail: 100, qty: 1, price: 0, tax: 0, discount: 0 }]);
  };

  const removeProduct = (id: number) => {
    if (products.length > 1) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  const calculateSubtotal = () => products.reduce((acc, curr) => acc + (curr.qty * curr.price), 0);
  const calculateTax = () => products.reduce((acc, curr) => acc + ((curr.qty * curr.price) * (curr.tax / 100)), 0);
  const calculateDiscount = () => products.reduce((acc, curr) => acc + curr.discount, 0);
  const calculateTotal = () => calculateSubtotal() + calculateTax() - calculateDiscount();

  const handleSave = () => {
    // Future backend:
    // Check inventory stock before confirming sale
    // Deduct inventory after successful sale
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-gray-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-7xl max-h-full overflow-hidden flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 shrink-0 bg-white">
          <h2 className="text-lg font-semibold text-gray-900">New Sales Order</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 scrollbar-thin">
          <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Sales Order Number</label>
                <input type="text" defaultValue="SO-2026-084" className="w-full px-3 py-2 border border-gray-300 rounded-lg outline-none text-sm bg-gray-50 font-mono text-gray-500" readOnly />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Sales Type <span className="text-red-500">*</span></label>
                <select value={salesType} onChange={e => setSalesType(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm bg-white shadow-sm">
                  <option>Direct Sale</option>
                  <option>Retail Sale</option>
                  <option>Online Order</option>
                  <option>PoS Billing</option>
                  <option>Wholesale Sale</option>
                </select>
              </div>
              
              {salesType !== 'PoS Billing' && (
                <>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Customer <span className="text-red-500">*</span></label>
                    <div className="flex gap-2">
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm bg-white shadow-sm">
                        <option value="">Select Customer...</option>
                        <option value="1">Walk-in Customer</option>
                        <option value="2">Alice Smith</option>
                        <option value="3">Tech Solutions Inc</option>
                      </select>
                      <button type="button" onClick={onAddCustomer} className="px-3 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 border border-gray-300 transition-colors shrink-0" title="Add Customer">
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Date <span className="text-red-500">*</span></label>
                    <input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm shadow-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Delivery Method <span className="text-red-500">*</span></label>
                    <select value={deliveryMethod} onChange={e => setDeliveryMethod(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm bg-white shadow-sm">
                      <option>Customer Pickup</option>
                      <option>Local Delivery</option>
                      <option>Courier Service</option>
                      <option>Van Delivery</option>
                      <option>Third Party Logistics</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Delivery Status</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm bg-white shadow-sm">
                      <option>Pending</option>
                      <option>Packed</option>
                      <option>Out For Delivery</option>
                      <option>Delivered</option>
                    </select>
                  </div>
                </>
              )}
            </div>

            {salesType === 'PoS Billing' ? (
               <POSBilling />
            ) : (
              <>
                <DeliverySection salesType={salesType} />
                {deliveryMethod === 'Van Delivery' && <VanDeliveryForm />}
                
                <div className="mt-8">
                  <h3 className="text-base font-semibold text-gray-900 mb-4 tracking-tight">Line Items</h3>
                  <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-gray-50 text-gray-500 font-medium">
                        <tr>
                          <th className="px-4 py-3 border-b">Product Name</th>
                          <th className="px-4 py-3 border-b w-24 hidden sm:table-cell">SKU</th>
                          <th className="px-4 py-3 border-b w-24 hidden lg:table-cell text-center">In Stock</th>
                          <th className="px-4 py-3 border-b w-24">Qty</th>
                          <th className="px-4 py-3 border-b w-32">Unit Price</th>
                          <th className="px-4 py-3 border-b w-24 hidden md:table-cell">Tax %</th>
                          <th className="px-4 py-3 border-b w-24 hidden md:table-cell">Discount</th>
                          <th className="px-4 py-3 border-b w-32">Subtotal</th>
                          <th className="px-4 py-3 border-b w-14"></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 bg-white">
                        {products.map((p, i) => (
                          <tr key={p.id} className="group hover:bg-gray-50 transition-colors">
                            <td className="p-2"><input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm bg-transparent" placeholder="Product name" /></td>
                            <td className="p-2 hidden sm:table-cell"><input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm bg-transparent" placeholder="SKU" /></td>
                            <td className="p-2 hidden lg:table-cell text-center font-medium text-emerald-600">{p.avail}</td>
                            <td className="p-2">
                              <input type="number" min="1" value={p.qty} onChange={(e) => {
                                const newP = [...products]; newP[i].qty = Number(e.target.value); setProducts(newP);
                              }} className={`w-full px-3 py-2 border ${p.qty > p.avail ? 'border-red-300 bg-red-50 focus:ring-red-600' : 'border-gray-300 focus:ring-blue-600'} rounded-lg outline-none text-sm bg-transparent`} />
                            </td>
                            <td className="p-2"><input type="number" min="0" step="0.01" value={p.price} onChange={(e) => {
                              const newP = [...products]; newP[i].price = Number(e.target.value); setProducts(newP);
                            }} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm bg-transparent" /></td>
                            <td className="p-2 hidden md:table-cell"><input type="number" min="0" value={p.tax} onChange={(e) => {
                              const newP = [...products]; newP[i].tax = Number(e.target.value); setProducts(newP);
                            }} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm bg-transparent" /></td>
                            <td className="p-2 hidden md:table-cell"><input type="number" min="0" value={p.discount} onChange={(e) => {
                              const newP = [...products]; newP[i].discount = Number(e.target.value); setProducts(newP);
                            }} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 outline-none text-sm bg-transparent" /></td>
                            <td className="px-4 py-2 font-semibold text-gray-900">${((p.qty * p.price) + (p.qty * p.price * p.tax / 100) - p.discount).toFixed(2)}</td>
                            <td className="px-2 py-2 text-center">
                              <button type="button" onClick={() => removeProduct(p.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50" disabled={products.length <= 1}>
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <div className="bg-gray-50 px-4 py-3 border-t border-gray-200">
                      <button type="button" onClick={addProduct} className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors">
                        <Plus className="h-4 w-4 mr-1" /> Add Order Line
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <h3 className="text-base font-semibold text-gray-900 mb-4 tracking-tight">Payment Details</h3>
                  <PaymentSection />
                </div>

                <div className="flex flex-col lg:flex-row gap-8 justify-between items-start pt-6 border-t border-gray-200 mt-8">
                  <div className="w-full lg:w-1/2 space-y-2">
                    <label className="block text-sm font-medium text-gray-700">Internal Notes</label>
                    <textarea rows={5} className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-600 outline-none text-sm resize-none shadow-sm" placeholder="Add any notes here..."></textarea>
                  </div>
                  
                  <div className="w-full lg:w-[380px] rounded-2xl border border-gray-200 bg-gray-50 p-6 space-y-4 shadow-sm shrink-0">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500 font-medium">Subtotal</span>
                      <span className="font-semibold text-gray-900">${calculateSubtotal().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500 font-medium">Tax Area</span>
                      <span className="font-semibold text-gray-900">${calculateTax().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm text-red-600">
                      <span className="font-medium">Total Discount</span>
                      <span className="font-semibold">-${calculateDiscount().toFixed(2)}</span>
                    </div>
                    <div className="pt-4 mt-2 border-t border-gray-200 flex justify-between items-center">
                      <span className="text-lg font-bold text-gray-900">Grand Total</span>
                      <span className="text-3xl font-bold text-gray-900 tracking-tight">${calculateTotal().toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </>
            )}
          </form>
        </div>

        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-end gap-3 bg-gray-50 shrink-0">
          <button onClick={onClose} className="px-5 py-2.5 text-sm font-semibold text-gray-700 bg-white border border-gray-300 rounded-xl shadow-sm hover:bg-gray-50 transition-colors">
            Cancel
          </button>
          <button onClick={handleSave} className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-xl shadow-sm hover:bg-blue-700 transition-colors">
            Confirm Sale
          </button>
        </div>
      </div>
    </div>
  );
}
