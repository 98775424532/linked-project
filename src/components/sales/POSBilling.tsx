import { Search, Plus, Minus, X } from 'lucide-react';
import { useState } from 'react';

const MOCK_PRODUCTS = [
  { id: 1, name: 'Wireless Mouse', sku: 'WM-001', price: 25.00, stock: 120 },
  { id: 2, name: 'Mechanical Keyboard', sku: 'MK-024', price: 85.00, stock: 45 },
  { id: 3, name: 'USB-C Cable 2m', sku: 'CBL-02', price: 12.50, stock: 300 },
];

export default function POSBilling() {
  const [cart, setCart] = useState<any[]>([]);
  const [search, setSearch] = useState('');

  const addToCart = (product: any) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item));
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const updateQty = (id: number, delta: number) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.qty + delta);
        return { ...item, qty: newQty };
      }
      return item;
    }));
  };

  const removeItem = (id: number) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const total = cart.reduce((acc, item) => acc + (item.price * item.qty), 0);

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[500px]">
      {/* Product Selection */}
      <div className="w-full lg:w-2/3 flex flex-col bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 bg-gray-50">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input 
               type="text" 
               placeholder="Search products by Name or SKU (Scanner ready)..." 
               className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-shadow bg-white font-medium"
               value={search}
               onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 grid grid-cols-2 md:grid-cols-3 gap-4">
           {MOCK_PRODUCTS.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase())).map(product => (
             <div 
               key={product.id} 
               onClick={() => addToCart(product)}
               className="border border-gray-200 rounded-xl p-4 cursor-pointer hover:border-blue-500 hover:shadow-md transition-all flex flex-col justify-between bg-white h-full group"
             >
               <div>
                  <h4 className="font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">{product.name}</h4>
                  <p className="text-xs text-gray-500">SKU: {product.sku}</p>
               </div>
               <div className="mt-4 flex items-center justify-between">
                  <span className="font-bold text-gray-900">${product.price.toFixed(2)}</span>
                  <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-md">{product.stock} in stock</span>
               </div>
             </div>
           ))}
        </div>
      </div>

      {/* Cart Summary */}
      <div className="w-full lg:w-1/3 flex flex-col bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 bg-gray-50 shrink-0">
          <h3 className="font-semibold text-gray-900">Current Order</h3>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400">
               <p className="text-sm">Cart is empty</p>
               <p className="text-xs">Scan or select products to add</p>
            </div>
          ) : (
            <ul className="space-y-3">
              {cart.map(item => (
                <li key={item.id} className="flex flex-col gap-2 p-3 bg-gray-50 rounded-lg border border-gray-100">
                   <div className="flex justify-between items-start">
                     <div>
                       <span className="font-medium text-gray-900 text-sm block">{item.name}</span>
                       <span className="text-xs text-gray-500">${item.price.toFixed(2)} / ea</span>
                     </div>
                     <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-500"><X className="h-4 w-4"/></button>
                   </div>
                   <div className="flex items-center justify-between mt-1">
                      <div className="flex items-center gap-2 bg-white rounded-md border border-gray-200 p-0.5 shadow-sm">
                        <button onClick={() => updateQty(item.id, -1)} className="p-1 hover:bg-gray-100 rounded text-gray-600"><Minus className="h-3 w-3"/></button>
                        <span className="text-sm font-semibold w-6 text-center">{item.qty}</span>
                        <button onClick={() => updateQty(item.id, 1)} className="p-1 hover:bg-gray-100 rounded text-gray-600"><Plus className="h-3 w-3"/></button>
                      </div>
                      <span className="font-bold text-gray-900 text-sm">${(item.price * item.qty).toFixed(2)}</span>
                   </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="p-4 border-t border-gray-200 bg-gray-50 flex flex-col gap-3 shrink-0">
           <div className="flex justify-between items-end">
              <span className="font-semibold text-gray-700">Total</span>
              <span className="font-bold text-2xl text-blue-600">${total.toFixed(2)}</span>
           </div>
           {/* Add a shortcut or quick checkout button indicator here if needed */}
        </div>
      </div>
    </div>
  );
}
