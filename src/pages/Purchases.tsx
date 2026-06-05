import { Plus, Filter, Calendar, Search } from 'lucide-react';
import { useState, useMemo, useEffect } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import PurchaseKPICards from '../components/purchases/PurchaseKPICards';
import PurchaseTable from '../components/purchases/PurchaseTable';
import PurchaseForm from '../components/purchases/PurchaseForm';
import VendorForm from '../components/purchases/VendorForm';
import PurchaseDetailsDrawer from '../components/purchases/PurchaseDetailsDrawer';
import PurchaseDocumentUpload from '../components/purchases/PurchaseDocumentUpload';
import GoodsReceiveModal from '../components/purchases/GoodsReceiveModal';
import type { SortDescriptor } from '../components/tables/Table';

const mockData = [
  { poNumber: 'PO-2026-001', vendorName: 'Tech Supplies Pvt Ltd', orderDate: '2026-05-28', expectedDate: '2026-06-05', totalAmount: 4500.00, status: 'Draft', paymentStatus: 'Pending Payment' },
  { poNumber: 'PO-2026-002', vendorName: 'Office Furniture Co', orderDate: '2026-05-25', expectedDate: '2026-06-01', totalAmount: 12500.00, status: 'Sent', paymentStatus: 'Payment Done' },
  { poNumber: 'PO-2026-003', vendorName: 'Global Electronics', orderDate: '2026-05-20', expectedDate: '2026-05-25', totalAmount: 3200.50, status: 'Received', paymentStatus: 'Pending Payment' }
];

export default function Purchases() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const [searchParams, setSearchParams] = useSearchParams();
  
  const [data] = useState(mockData);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Statuses');
  const [paymentStatusFilter, setPaymentStatusFilter] = useState('All Payments');
  const [vendorFilter, setVendorFilter] = useState('All Vendors');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [sortState, setSortState] = useState<SortDescriptor[]>([]);
  
  // Modals state
  const [isVendorFormOpen, setIsVendorFormOpen] = useState(false);
  const [selectedPOForDetails, setSelectedPOForDetails] = useState<any>(null);
  const [selectedPOForUpload, setSelectedPOForUpload] = useState<any>(null);
  const [selectedPOForReceive, setSelectedPOForReceive] = useState<any>(null);
  
  const [prefillData, setPrefillData] = useState<any>(() => {
    if (searchParams.get('action') === 'create_po') {
      return {
        items: [{
          productName: searchParams.get('productName') || '',
          sku: '',
          description: 'Reorder from low stock alert',
          quantity: (Number(searchParams.get('minStock')) || 0) * 2 || 10,
          unitPrice: Number(searchParams.get('costPrice')) || 0,
          taxPercent: Number(searchParams.get('tax')) || 0,
          totalAmount: 0
        }]
      };
    }
    return null;
  });

  const [isPurchaseFormOpen, setIsPurchaseFormOpen] = useState(() => {
    return searchParams.get('action') === 'create_po';
  });

  useEffect(() => {
    if (searchParams.get('action') === 'create_po') {
       // Clean up URL without triggering re-renders
       setSearchParams({});
    }
  }, [searchParams, setSearchParams]);

  const handleCreateNew = () => {
    setPrefillData(null);
    setIsPurchaseFormOpen(true);
  };
  
  const handleViewDetails = (item: any) => setSelectedPOForDetails(item);
  const handleUploadDocument = (item: any) => setSelectedPOForUpload(item);
  const handleReceiveGoods = (item: any) => setSelectedPOForReceive(item);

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
        item.poNumber.toLowerCase().includes(q) || 
        item.vendorName.toLowerCase().includes(q)
      );
    }
    if (statusFilter !== 'All Statuses') {
      result = result.filter(item => item.status === statusFilter);
    }
    if (paymentStatusFilter !== 'All Payments') {
      result = result.filter(item => item.paymentStatus === paymentStatusFilter);
    }
    if (vendorFilter !== 'All Vendors') {
      result = result.filter(item => item.vendorName === vendorFilter);
    }
    if (startDate) {
      result = result.filter(item => new Date(item.orderDate) >= new Date(startDate));
    }
    if (endDate) {
      result = result.filter(item => new Date(item.orderDate) <= new Date(endDate));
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
  }, [data, search, statusFilter, paymentStatusFilter, vendorFilter, startDate, endDate, sortState]);


  return (
    <div className="space-y-6">
      {/* Purchase Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between sticky top-0 bg-[#F9FAFB] z-10 py-2 border-b border-gray-200 lg:border-none">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Purchases</h1>
          <p className="text-sm text-gray-500 mt-1">Manage purchase orders, vendor invoices, goods receiving, and payment workflows.</p>
        </div>
        <button onClick={handleCreateNew} className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors shrink-0">
          <Plus className="h-5 w-5" />
          New Purchase
        </button>
      </div>

      {/* KPI Cards */}
      <PurchaseKPICards />

      {/* Filters and Table Area */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-200 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between bg-white">
          <div className="relative max-w-md w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input 
               type="text" 
               placeholder="Search PO number or vendor..." 
               className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-shadow"
               value={search}
               onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
             <div className="relative">
                <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} className="appearance-none pl-4 pr-10 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 hover:bg-gray-50 cursor-pointer text-gray-700 font-medium transition-colors">
                  <option>All Statuses</option>
                  <option>Draft</option>
                  <option>Sent</option>
                  <option>Received</option>
                </select>
                <Filter className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
             </div>
             <div className="relative">
                <select value={paymentStatusFilter} onChange={e => setPaymentStatusFilter(e.target.value)} className="appearance-none pl-4 pr-10 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 hover:bg-gray-50 cursor-pointer text-gray-700 font-medium transition-colors">
                  <option>All Payments</option>
                  <option>Pending Payment</option>
                  <option>Payment Done</option>
                </select>
             </div>
             <div className="relative hidden lg:block">
                <select value={vendorFilter} onChange={e => setVendorFilter(e.target.value)} className="appearance-none pl-4 pr-10 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 hover:bg-gray-50 cursor-pointer text-gray-700 font-medium transition-colors">
                  <option>All Vendors</option>
                  <option>Tech Supplies Pvt Ltd</option>
                  <option>Office Furniture Co</option>
                  <option>Global Electronics</option>
                </select>
             </div>
             
             <div className="flex items-center gap-2 bg-gray-50 border border-gray-300 rounded-lg px-3 py-1.5 focus-within:ring-2 focus-within:ring-blue-600 focus-within:border-blue-600 transition-shadow">
               <Calendar className="h-4 w-4 text-gray-400" />
               <input 
                 type="date" 
                 value={startDate}
                 onChange={e => setStartDate(e.target.value)}
                 className="bg-transparent border-none text-sm text-gray-700 focus:ring-0 outline-none w-[110px]"
                 aria-label="Start Date"
               />
               <span className="text-gray-400 text-sm">to</span>
               <input 
                 type="date"
                 value={endDate}
                 onChange={e => setEndDate(e.target.value)}
                 className="bg-transparent border-none text-sm text-gray-700 focus:ring-0 outline-none w-[110px]"
                 aria-label="End Date"
               />
             </div>
          </div>
        </div>

        {/* Table */}
        <div className="p-0 border-none rounded-none shadow-none">
          <PurchaseTable 
            data={filteredAndSortedData} 
            onView={handleViewDetails}
            onReceive={handleReceiveGoods}
            onUpload={handleUploadDocument}
            onSort={handleSort}
            sortState={sortState}
          />
        </div>
      </div>

      {/* Modals & Drawers */}
      <PurchaseForm isOpen={isPurchaseFormOpen} onClose={() => setIsPurchaseFormOpen(false)} onAddVendor={() => setIsVendorFormOpen(true)} initialData={prefillData} />
      <VendorForm isOpen={isVendorFormOpen} onClose={() => setIsVendorFormOpen(false)} />
      <PurchaseDetailsDrawer isOpen={!!selectedPOForDetails} onClose={() => setSelectedPOForDetails(null)} data={selectedPOForDetails} />
      <PurchaseDocumentUpload isOpen={!!selectedPOForUpload} onClose={() => setSelectedPOForUpload(null)} data={selectedPOForUpload} />
      <GoodsReceiveModal isOpen={!!selectedPOForReceive} onClose={() => setSelectedPOForReceive(null)} data={selectedPOForReceive} />
    </div>
  );
}
