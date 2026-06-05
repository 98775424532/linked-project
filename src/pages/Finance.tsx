import { Plus, Filter, Search, Download } from 'lucide-react';
import { useState, useMemo } from 'react';
import FinanceKPICards from '../components/finance/FinanceKPICards';
import FinanceTable from '../components/finance/FinanceTable';
import ExpenseForm from '../components/finance/ExpenseForm';
import IncomeForm from '../components/finance/IncomeForm';
import ProfitLossSummary from '../components/finance/ProfitLossSummary';
import BalanceSheetSummary from '../components/finance/BalanceSheetSummary';
import CashFlowAnalytics from '../components/finance/CashFlowAnalytics';
import SalaryManagement from '../components/finance/SalaryManagement';
import ExpenseDetailsDrawer from '../components/finance/ExpenseDetailsDrawer';
import FinanceDocumentUpload from '../components/finance/FinanceDocumentUpload';
import FinancialReports from '../components/finance/FinancialReports';
import FinanceExtras from '../components/finance/FinanceExtras';
import type { SortDescriptor } from '../components/tables/Table';

const mockFinanceData = [
  { entryNumber: 'FIN-001', entryType: 'Expense', category: 'Purchases', amount: 15400.00, paymentMethod: 'Bank Transfer', paymentStatus: 'Paid', description: 'Raw materials from Supplier A', referenceModule: 'Purchase', referenceId: 'PO-2026-001', createdAt: '2026-05-28' },
  { entryNumber: 'FIN-002', entryType: 'Income', category: 'Sales Income', amount: 32500.00, paymentMethod: 'Credit Card', paymentStatus: 'Paid', description: 'Monthly subscription revenue', referenceModule: 'Sales', referenceId: 'SO-2026-084', createdAt: '2026-05-29' },
  { entryNumber: 'FIN-003', entryType: 'Expense', category: 'Rent', amount: 4500.00, paymentMethod: 'Cheque', paymentStatus: 'Pending', description: 'Warehouse Rent - May 2026', referenceModule: null, referenceId: null, createdAt: '2026-05-30' },
  { entryNumber: 'FIN-004', entryType: 'Expense', category: 'Employee Wages', amount: 12500.00, paymentMethod: 'Bank Transfer', paymentStatus: 'Paid', description: 'Staff Salaries - May 2026', referenceModule: 'Payroll', referenceId: 'SAL-05', createdAt: '2026-05-30' },
  { entryNumber: 'FIN-005', entryType: 'Income', category: 'Online Sales', amount: 8200.00, paymentMethod: 'UPI', paymentStatus: 'Paid', description: 'E-commerce platform sales', referenceModule: 'Sales', referenceId: 'WEB-001', createdAt: '2026-05-30' },
];

export default function Finance() {
  const [data] = useState(mockFinanceData);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All Types');
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [sortState, setSortState] = useState<SortDescriptor[]>([]);
  
  const [isExpenseFormOpen, setIsExpenseFormOpen] = useState(false);
  const [isIncomeFormOpen, setIsIncomeFormOpen] = useState(false);
  const [selectedEntryForDetails, setSelectedEntryForDetails] = useState<any>(null);
  const [selectedEntryForUpload, setSelectedEntryForUpload] = useState<any>(null);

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
        item.entryNumber.toLowerCase().includes(q) || 
        item.description.toLowerCase().includes(q)
      );
    }
    if (typeFilter !== 'All Types') {
      result = result.filter(item => item.entryType === typeFilter);
    }
    if (categoryFilter !== 'All Categories') {
      result = result.filter(item => item.category === categoryFilter);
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
  }, [data, search, typeFilter, categoryFilter, sortState]);

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto pb-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between sticky top-0 bg-[#F9FAFB] z-10 py-2 border-b border-gray-200 lg:border-none">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Finance & Expense Control</h1>
          <p className="text-sm text-gray-500 mt-1">Manage expenses, income, profitability, balance sheets, and financial operations.</p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button onClick={() => setIsIncomeFormOpen(true)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-green-700 transition-colors">
            <Plus className="h-5 w-5" />
            New Income
          </button>
          <button onClick={() => setIsExpenseFormOpen(true)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-red-700 transition-colors">
            <Plus className="h-5 w-5" />
            New Expense
          </button>
        </div>
      </div>

      <FinanceKPICards />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         <ProfitLossSummary />
         <CashFlowAnalytics />
      </div>

      <FinanceExtras />

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-gray-200 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between bg-white">
            <div className="relative max-w-md w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input 
                 type="text" 
                 placeholder="Search by entry number or description..." 
                 className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-shadow outline-none"
                 value={search}
                 onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            
            <div className="flex flex-wrap items-center gap-3">
               <div className="relative">
                  <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className="appearance-none pl-4 pr-10 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 hover:bg-gray-50 cursor-pointer text-gray-700 font-medium transition-colors outline-none w-full min-w-[140px]">
                    <option>All Types</option>
                    <option>Expense</option>
                    <option>Income</option>
                  </select>
                  <Filter className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
               </div>
               <div className="relative">
                  <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)} className="appearance-none pl-4 pr-10 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-600 hover:bg-gray-50 cursor-pointer text-gray-700 font-medium transition-colors outline-none w-full min-w-[160px]">
                    <option>All Categories</option>
                    <option>Purchases</option>
                    <option>Sales Income</option>
                    <option>Rent</option>
                    <option>Employee Wages</option>
                    <option>Online Sales</option>
                  </select>
               </div>
            </div>
          </div>

          <div className="p-0 border-none rounded-none shadow-none">
            <FinanceTable 
              data={filteredAndSortedData} 
              onView={(item) => setSelectedEntryForDetails(item)}
              onEdit={(item) => console.log('Edit', item)}
              onUpload={(item) => setSelectedEntryForUpload(item)}
              onDelete={(item) => console.log('Delete', item)}
              onSort={handleSort}
              sortState={sortState}
            />
          </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         <div className="lg:col-span-1 border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm flex flex-col">
            <BalanceSheetSummary />
         </div>
         <div className="lg:col-span-2 space-y-6">
            <SalaryManagement />
            <FinancialReports />
         </div>
      </div>

      <ExpenseForm isOpen={isExpenseFormOpen} onClose={() => setIsExpenseFormOpen(false)} />
      <IncomeForm isOpen={isIncomeFormOpen} onClose={() => setIsIncomeFormOpen(false)} />
      <ExpenseDetailsDrawer isOpen={!!selectedEntryForDetails} onClose={() => setSelectedEntryForDetails(null)} data={selectedEntryForDetails} />
      <FinanceDocumentUpload isOpen={!!selectedEntryForUpload} onClose={() => setSelectedEntryForUpload(null)} data={selectedEntryForUpload} />
      
    </div>
  );
}
