import { Eye, Edit, SlidersHorizontal, Activity, UploadCloud, Trash2, ArrowRightLeft } from 'lucide-react';
import Table, { SortDescriptor } from '../tables/Table';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

function StockStatusBadge({ status }: { status: string }) {
  const getStatusColor = (s: string) => {
    switch (s) {
      case 'In Stock': return 'bg-green-50 text-green-700 ring-green-600/20';
      case 'Low Stock': return 'bg-yellow-50 text-yellow-800 ring-yellow-600/20';
      case 'Out Of Stock': return 'bg-red-50 text-red-700 ring-red-600/20';
      case 'Critical': return 'bg-orange-50 text-orange-800 ring-orange-600/20';
      default: return 'bg-gray-50 text-gray-600 ring-gray-500/20';
    }
  };

  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset whitespace-nowrap w-fit shrink-0", getStatusColor(status))}>
      {status}
    </span>
  );
}

function ExpiryBadge({ status }: { status: string }) {
  if (!status || status === 'N/A') return <span className="text-gray-400 text-xs">-</span>;
  
  const getStatusColor = (s: string) => {
    switch (s) {
      case 'Safe': return 'bg-green-50 text-green-700 ring-green-600/20';
      case 'Near Expiry': return 'bg-yellow-50 text-yellow-800 ring-yellow-600/20';
      case 'Expired': return 'bg-red-50 text-red-700 ring-red-600/20';
      default: return 'bg-gray-50 text-gray-600 ring-gray-500/20';
    }
  };

  return (
    <span className={cn("inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset whitespace-nowrap w-fit shrink-0", getStatusColor(status))}>
      {status}
    </span>
  );
}

interface InventoryTableProps {
  data: any[];
  onView: (item: any) => void;
  onEdit: (item: any) => void;
  onAdjust: (item: any) => void;
  onMovements: (item: any) => void;
  onUpload: (item: any) => void;
  onSort?: (key: string, multi: boolean) => void;
  sortState?: SortDescriptor[];
}

export default function InventoryTable({ data, onView, onEdit, onAdjust, onMovements, onUpload, onSort, sortState }: InventoryTableProps) {
  return (
    <div className="w-full">
      <Table
        data={data}
        keyExtractor={(item: any) => item.sku}
        onSort={onSort}
        sortState={sortState}
        columns={[
          { 
            header: 'Product Name', 
            accessorKey: 'productName',
            sortable: true,
            cell: (item: any) => (
              <div className="flex flex-col">
                <span className="font-semibold text-gray-900">{item.productName}</span>
                <span className="text-xs text-gray-500">SKU: {item.sku}</span>
              </div>
            )
          },
          { header: 'Category', accessorKey: 'category', sortable: true },
          { 
            header: 'Stock', 
            accessorKey: 'currentStock',
            sortable: true,
            cell: (item: any) => (
              <div className="flex flex-col">
                 <span className="font-semibold text-gray-900">{item.currentStock} <span className="font-normal text-gray-500 text-xs">{item.unit}</span></span>
              </div>
            )
          },
          { 
            header: 'Cost / MRP', 
            accessorKey: 'costPrice',
            sortable: true,
            cell: (item: any) => (
              <div className="flex flex-col">
                 <span className="font-medium text-gray-900">${item.costPrice.toFixed(2)}</span>
                 <span className="text-xs text-gray-500">MRP: ${item.mrp.toFixed(2)}</span>
              </div>
            )
          },
          { 
            header: 'Status', 
            accessorKey: 'stockStatus',
            sortable: true,
            cell: (item: any) => <StockStatusBadge status={item.stockStatus} />
          },
          { 
            header: 'Expiry', 
            accessorKey: 'expiryStatus',
            sortable: true,
            cell: (item: any) => <ExpiryBadge status={item.expiryStatus} />
          },
          {
            header: 'Links',
            accessorKey: 'links',
            cell: (item: any) => (
              <div className="flex items-center gap-2">
                 {item.relatedPurchaseOrderId && <span className="px-1.5 py-0.5 bg-blue-50 text-blue-600 text-[10px] rounded border border-blue-100 font-medium cursor-pointer hover:bg-blue-100" title="View PO">PO</span>}
                 {item.relatedSalesOrderId && <span className="px-1.5 py-0.5 bg-indigo-50 text-indigo-600 text-[10px] rounded border border-indigo-100 font-medium cursor-pointer hover:bg-indigo-100" title="View Sales">SO</span>}
              </div>
            )
          },
          {
            header: 'Actions',
            accessorKey: 'actions',
            cell: (item: any) => (
              <div className="flex items-center gap-3">
                <button onClick={() => onView(item)} className="text-gray-400 hover:text-blue-600 transition-colors" title="View Details">
                  <Eye className="h-4 w-4" />
                </button>
                <button onClick={() => onEdit(item)} className="text-gray-400 hover:text-blue-600 transition-colors" title="Edit">
                  <Edit className="h-4 w-4" />
                </button>
                <button onClick={() => onAdjust(item)} className="text-gray-400 hover:text-orange-600 transition-colors" title="Adjust Stock">
                  <SlidersHorizontal className="h-4 w-4" />
                </button>
                <button onClick={() => onMovements(item)} className="text-gray-400 hover:text-purple-600 transition-colors" title="Stock Movements">
                  <Activity className="h-4 w-4" />
                </button>
                <button onClick={() => onUpload(item)} className="text-gray-400 hover:text-gray-800 transition-colors" title="Upload Document">
                  <UploadCloud className="h-4 w-4" />
                </button>
                <button className="text-gray-400 hover:text-red-600 transition-colors" title="Delete">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            )
          }
        ]}
      />
    </div>
  );
}
