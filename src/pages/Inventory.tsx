import { Plus, Filter, Search, FileDown } from 'lucide-react';
import { useState, useMemo } from 'react';
import InventoryKPICards from '../components/inventory/InventoryKPICards';
import InventoryTable from '../components/inventory/InventoryTable';
import ProductForm from '../components/inventory/ProductForm';
import InventoryAdjustmentModal from '../components/inventory/InventoryAdjustmentModal';
import ProductDetailsDrawer from '../components/inventory/ProductDetailsDrawer';
import ProductDocumentUpload from '../components/inventory/ProductDocumentUpload';
import InventoryValuation from '../components/inventory/InventoryValuation';
import LowStockAlerts from '../components/inventory/LowStockAlerts';
import ExpiryTracking from '../components/inventory/ExpiryTracking';
import type { SortDescriptor } from '../components/tables/Table';

const mockInventoryData = [
  { productName: 'Wireless Mouse Pro', sku: 'WM-P-01', category: 'Electronics', currentStock: 145, unit: 'Nos', mrp: 49.99, costPrice: 25.00, sellingPrice: 45.00, valuationMethod: 'Average Costing', stockStatus: 'In Stock', expiryStatus: 'N/A', relatedPurchaseOrderId: 'PO-001', relatedSalesOrderId: null },
  { productName: 'Organic Coffee Beans', sku: 'FOOD-CB-02', category: 'Food & Beverages', currentStock: 8, unit: 'Kgs', mrp: 25.00, costPrice: 15.00, sellingPrice: 22.00, valuationMethod: 'FIFO', stockStatus: 'Critical', expiryStatus: 'Near Expiry', hasExpiry: true, batchNumber: 'BCH-8442', manufacturingDate: '2025-01-10', expiryDate: '2026-06-15', relatedPurchaseOrderId: 'PO-008', relatedSalesOrderId: 'SO-102' },
  { productName: 'Desk Chair Ergonomic', sku: 'FURN-DC-01', category: 'Furniture', currentStock: 0, unit: 'Nos', mrp: 199.00, costPrice: 120.00, sellingPrice: 180.00, valuationMethod: 'FIFO', stockStatus: 'Out Of Stock', expiryStatus: 'N/A', relatedPurchaseOrderId: null, relatedSalesOrderId: 'SO-105' },
  { productName: 'Printing Paper A4 Ream', sku: 'STAT-A4-01', category: 'Stationery', currentStock: 450, unit: 'Boxes', mrp: 8.50, costPrice: 4.25, sellingPrice: 7.50, valuationMethod: 'Average Costing', stockStatus: 'In Stock', expiryStatus: 'N/A', relatedPurchaseOrderId: 'PO-012', relatedSalesOrderId: null },
  { productName: 'Almond Milk 1L', sku: 'FOOD-AM-01', category: 'Food & Beverages', currentStock: 25, unit: 'Ltrs', mrp: 4.50, costPrice: 2.10, sellingPrice: 4.00, valuationMethod: 'FIFO', stockStatus: 'Low Stock', expiryStatus: 'Expired', hasExpiry: true, batchNumber: 'BCH-9110', manufacturingDate: '2025-11-20', expiryDate: '2026-05-25', relatedPurchaseOrderId: 'PO-015', relatedSalesOrderId: null },
];

export default function Inventory() {
  const [data] = useState(mockInventoryData);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [statusFilter, setStatusFilter] = useState('All Statuses');
  const [sortState, setSortState] = useState<SortDescriptor[]>([]);
  
  const [isProductFormOpen, setIsProductFormOpen] = useState(false);
  const [selectedProductForAdjust, setSelectedProductForAdjust] = useState<any>(null);
  const [selectedProductForDetails, setSelectedProductForDetails] = useState<any>(null);
  const [selectedProductForUpload, setSelectedProductForUpload] = useState<any>(null);

  const handleSort = (key: string, isMulti: boolean) => {
    setSortState(prev => {
      const existingParamsIndex = prev.findIndex(s => s.key === key);
      const isCurrentlyAsc = existingParamsIndex >= 0 && prev[existingParamsIndex].direction === 'asc';
      const isCurrentlyDesc = existingParamsIndex >= 0 && prev[existingParamsIndex].direction === 'desc';

      let newSort: SortDescriptor | null = null;
      if (!isCurrentlyAsc && !isCurrentlyDesc) {
        newSort = { key, direction: 'asc' };
      } else if (isCurrentlyAsc) {
        newSort = { key, direction: 'desc' };
      } else {
        newSort = null; // remove sort
      }

      if (isMulti) {
        const next = [...prev];
        if (newSort) {
          if (existingParamsIndex >= 0) {
            next[existingParamsIndex] = newSort;
          } else {
            next.push(newSort);
          }
        } else {
          if (existingParamsIndex >= 0) {
            next.splice(existingParamsIndex, 1);
          }
        }
        return next;
      } else {
        return newSort ? [newSort] : [];
      }
    });
  };

  const filteredAndSortedData = useMemo(() => {
    let result = [...data];

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(item => 
        item.productName.toLowerCase().includes(q) || 
        item.sku.toLowerCase().includes(q)
      );
    }
    if (categoryFilter !== 'All Categories') {
      result = result.filter(item => item.category === categoryFilter);
    }
    if (statusFilter !== 'All Statuses') {
      result = result.filter(item => item.stockStatus === statusFilter);
    }

    if (sortState.length > 0) {
      result.sort((a, b) => {
        for (const sort of sortState) {
          const aVal = (a as any)[sort.key];
          const bVal = (b as any)[sort.key];

          if (aVal < bVal) return sort.direction === 'asc' ? -1 : 1;
          if (aVal > bVal) return sort.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return result;
  }, [data, search, categoryFilter, statusFilter, sortState]);


  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between sticky top-0 bg-[#F9FAFB] z-10 py-2 border-b border-gray-200 lg:border-none">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Inventory</h1>
          <p className="text-sm text-gray-500 mt-1">Manage products, stock movements, inventory valuation, expiry tracking, and warehouse operations.</p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-white border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50 transition-colors hidden sm:flex">
             <FileDown className="h-4 w-4" /> Export
          </button>
          <button onClick={() => setIsProductFormOpen(true)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors">
            <Plus className="h-5 w-5" />
            Add Product
          </button>
        </div>
      </div>

      <InventoryKPICards />
      
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
         <div className="xl:col-span-2 space-y-6">
            <InventoryValuation />
            
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
              <div className="p-4 border-b border-gray-200 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between bg-white">
                <div className="relative max-w-md w-full">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input 
                     type="text" 
                     placeholder="Search products by name or SKU..." 
                     className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-shadow outline-none"
                     value={search}
                     onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                
                <div className="flex flex-wrap items-center gap-3">
                   <div className="relative">
                      <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)} className="appearance-none pl-4 pr-10 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 hover:bg-gray-50 cursor-pointer text-gray-700 font-medium transition-colors outline-none">
                        <option>All Categories</option>
                        <option>Electronics</option>
                        <option>Furniture</option>
                        <option>Stationery</option>
                        <option>Food & Beverages</option>
                      </select>
                      <Filter className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                   </div>
                   <div className="relative">
                      <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="appearance-none pl-4 pr-10 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 hover:bg-gray-50 cursor-pointer text-gray-700 font-medium transition-colors outline-none">
                        <option>All Statuses</option>
                        <option>In Stock</option>
                        <option>Low Stock</option>
                        <option>Critical</option>
                        <option>Out Of Stock</option>
                      </select>
                   </div>
                </div>
              </div>

              <div className="p-0 border-none rounded-none shadow-none">
                <InventoryTable 
                  data={filteredAndSortedData} 
                  onView={(item) => setSelectedProductForDetails(item)}
                  onEdit={(item) => console.log('Edit', item)}
                  onAdjust={(item) => setSelectedProductForAdjust(item)}
                  onMovements={(item) => setSelectedProductForDetails(item)}
                  onUpload={(item) => setSelectedProductForUpload(item)}
                  onSort={handleSort}
                  sortState={sortState}
                />
              </div>
            </div>
         </div>
         
         <div className="space-y-6">
            <LowStockAlerts />
            <ExpiryTracking />
         </div>
      </div>

      <ProductForm 
         isOpen={isProductFormOpen} 
         onClose={() => setIsProductFormOpen(false)} 
      />
      <InventoryAdjustmentModal
         isOpen={!!selectedProductForAdjust}
         onClose={() => setSelectedProductForAdjust(null)}
         product={selectedProductForAdjust}
      />
      <ProductDetailsDrawer
         isOpen={!!selectedProductForDetails}
         onClose={() => setSelectedProductForDetails(null)}
         data={selectedProductForDetails}
      />
      <ProductDocumentUpload
         isOpen={!!selectedProductForUpload}
         onClose={() => setSelectedProductForUpload(null)}
         data={selectedProductForUpload}
      />
      
    </div>
  );
}
