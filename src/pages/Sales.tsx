import { Plus, Filter, Calendar, Search } from 'lucide-react';
import { useState, useMemo } from 'react';
import SalesKPICards from '../components/sales/SalesKPICards';
import SalesTable from '../components/sales/SalesTable';
import SalesForm from '../components/sales/SalesForm';
import CustomerForm from '../components/sales/CustomerForm';
import SalesDetailsDrawer from '../components/sales/SalesDetailsDrawer';
import SalesDocumentUpload from '../components/sales/SalesDocumentUpload';
import type { SortDescriptor } from '../components/tables/Table';

const mockSalesData = [
  { salesOrderNumber: 'SO-2026-001', customerName: 'Walk-in Customer', salesType: 'PoS Billing', salesDate: '2026-05-30', deliveryMethod: 'Local Delivery', totalAmount: 145.50, paymentStatus: 'Paid', deliveryStatus: 'Delivered' },
  { salesOrderNumber: 'SO-2026-002', customerName: 'Tech Solutions Inc', salesType: 'Wholesale Sale', salesDate: '2026-05-29', deliveryMethod: 'Van Delivery', totalAmount: 8500.00, paymentStatus: 'Partial', deliveryStatus: 'Out For Delivery' },
  { salesOrderNumber: 'SO-2026-003', customerName: 'Alice Smith', salesType: 'Online Order', salesDate: '2026-05-29', deliveryMethod: 'Courier Service', totalAmount: 420.00, paymentStatus: 'Pending', deliveryStatus: 'Packed' },
  { salesOrderNumber: 'SO-2026-004', customerName: 'Bob Johnson', salesType: 'Direct Sale', salesDate: '2026-05-28', deliveryMethod: 'Customer Pickup', totalAmount: 1250.00, paymentStatus: 'Paid', deliveryStatus: 'Confirmed' }
];

export default function Sales() {
  const [data] = useState(mockSalesData);
  const [search, setSearch] = useState('');
  const [salesTypeFilter, setSalesTypeFilter] = useState('All Types');
  const [statusFilter, setStatusFilter] = useState('All Statuses');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [sortState, setSortState] = useState<SortDescriptor[]>([]);
  
  const [isSalesFormOpen, setIsSalesFormOpen] = useState(false);
  const [isCustomerFormOpen, setIsCustomerFormOpen] = useState(false);
  const [selectedSOForDetails, setSelectedSOForDetails] = useState<any>(null);
  const [selectedSOForUpload, setSelectedSOForUpload] = useState<any>(null);

  const handleCreateNew = () => setIsSalesFormOpen(true);
  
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
        newSort = null;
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
        item.salesOrderNumber.toLowerCase().includes(q) || 
        item.customerName.toLowerCase().includes(q)
      );
    }
    if (salesTypeFilter !== 'All Types') {
       result = result.filter(item => item.salesType === salesTypeFilter);
    }
    if (statusFilter !== 'All Statuses') {
      result = result.filter(item => item.deliveryStatus === statusFilter);
    }
    if (startDate) {
      result = result.filter(item => new Date(item.salesDate) >= new Date(startDate));
    }
    if (endDate) {
      result = result.filter(item => new Date(item.salesDate) <= new Date(endDate));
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
  }, [data, search, salesTypeFilter, statusFilter, startDate, endDate, sortState]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between sticky top-0 bg-[#F9FAFB] z-10 py-2 border-b border-gray-200 lg:border-none">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Sales</h1>
          <p className="text-sm text-gray-500 mt-1">Manage sales orders, customers, invoices, delivery operations, and payment workflows.</p>
        </div>
        <button onClick={handleCreateNew} className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors shrink-0">
          <Plus className="h-5 w-5" />
          New Sale
        </button>
      </div>

      <SalesKPICards />

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
        <div className="p-4 border-b border-gray-200 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between bg-white">
          <div className="relative max-w-md w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input 
               type="text" 
               placeholder="Search by SO Number or Customer..." 
               className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-shadow outline-none"
               value={search}
               onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
             <div className="relative">
                <select value={salesTypeFilter} onChange={e => setSalesTypeFilter(e.target.value)} className="appearance-none pl-4 pr-10 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 hover:bg-gray-50 cursor-pointer text-gray-700 font-medium transition-colors outline-none">
                  <option>All Types</option>
                  <option>Direct Sale</option>
                  <option>Retail Sale</option>
                  <option>Online Order</option>
                  <option>PoS Billing</option>
                  <option>Wholesale Sale</option>
                </select>
                <Filter className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
             </div>
             <div className="relative">
                <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="appearance-none pl-4 pr-10 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 hover:bg-gray-50 cursor-pointer text-gray-700 font-medium transition-colors outline-none">
                  <option>All Statuses</option>
                  <option>Draft</option>
                  <option>Confirmed</option>
                  <option>Packed</option>
                  <option>Out For Delivery</option>
                  <option>Delivered</option>
                  <option>Cancelled</option>
                </select>
             </div>
             <div className="flex items-center gap-2 bg-white border border-gray-300 rounded-lg px-3 py-1.5 focus-within:ring-2 focus-within:ring-blue-600 focus-within:border-blue-600 transition-shadow">
               <Calendar className="h-4 w-4 text-gray-400" />
               <input 
                 type="date" 
                 value={startDate}
                 onChange={e => setStartDate(e.target.value)}
                 className="bg-transparent border-none text-sm text-gray-700 focus:ring-0 outline-none w-[110px]"
               />
               <span className="text-gray-400 text-sm">to</span>
               <input 
                 type="date"
                 value={endDate}
                 onChange={e => setEndDate(e.target.value)}
                 className="bg-transparent border-none text-sm text-gray-700 focus:ring-0 outline-none w-[110px]"
               />
             </div>
          </div>
        </div>

        <div className="p-0 border-none rounded-none shadow-none">
          <SalesTable 
            data={filteredAndSortedData} 
            onView={setSelectedSOForDetails}
            onCreateInvoice={(item) => console.log('Create invoice', item)}
            onDelivered={(item) => console.log('Mark delivered', item)}
            onUpload={setSelectedSOForUpload}
            onSort={handleSort}
            sortState={sortState}
          />
        </div>
      </div>

      <SalesForm 
         isOpen={isSalesFormOpen} 
         onClose={() => setIsSalesFormOpen(false)} 
         onAddCustomer={() => setIsCustomerFormOpen(true)} 
      />
      <CustomerForm 
         isOpen={isCustomerFormOpen} 
         onClose={() => setIsCustomerFormOpen(false)} 
      />
      <SalesDetailsDrawer 
         isOpen={!!selectedSOForDetails} 
         onClose={() => setSelectedSOForDetails(null)} 
         data={selectedSOForDetails} 
      />
      <SalesDocumentUpload 
         isOpen={!!selectedSOForUpload} 
         onClose={() => setSelectedSOForUpload(null)} 
         data={selectedSOForUpload} 
      />
    </div>
  );
}
