import { Eye, Edit, UploadCloud, Trash2, ArrowDownRight, ArrowUpRight } from 'lucide-react';
import Table, { SortDescriptor } from '../tables/Table';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

function StatusBadge({ status }: { status: string }) {
  const getStatusColor = (s: string) => {
    switch (s) {
      case 'Paid': return 'bg-green-50 text-green-700 ring-green-600/20';
      case 'Pending': return 'bg-yellow-50 text-yellow-800 ring-yellow-600/20';
      case 'Overdue': return 'bg-red-50 text-red-700 ring-red-600/20';
      default: return 'bg-gray-50 text-gray-600 ring-gray-500/20';
    }
  };

  return (
    <span className={cn("inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset whitespace-nowrap w-fit shrink-0", getStatusColor(status))}>
      {status}
    </span>
  );
}

interface FinanceTableProps {
  data: any[];
  onView: (item: any) => void;
  onEdit: (item: any) => void;
  onUpload: (item: any) => void;
  onDelete: (item: any) => void;
  onSort?: (key: string, multi: boolean) => void;
  sortState?: SortDescriptor[];
}

export default function FinanceTable({ data, onView, onEdit, onUpload, onDelete, onSort, sortState }: FinanceTableProps) {
  return (
    <div className="w-full">
      <Table
        data={data}
        keyExtractor={(item: any) => item.entryNumber}
        onSort={onSort}
        sortState={sortState}
        columns={[
          { 
            header: 'Entry', 
            accessorKey: 'entryNumber',
            sortable: true,
            cell: (item: any) => (
              <div className="flex flex-col">
                <span className="font-semibold text-gray-900">{item.entryNumber}</span>
                <span className="text-xs text-gray-500">{item.createdAt}</span>
              </div>
            )
          },
          { 
            header: 'Type', 
            accessorKey: 'entryType',
            sortable: true,
            cell: (item: any) => (
              <div className="flex items-center gap-1.5">
                 {item.entryType === 'Income' ? (
                    <ArrowDownRight className="h-4 w-4 text-green-500" />
                 ) : (
                    <ArrowUpRight className="h-4 w-4 text-red-500" />
                 )}
                 <span className={`text-sm font-medium ${item.entryType === 'Income' ? 'text-green-700' : 'text-red-700'}`}>{item.entryType}</span>
              </div>
            )
          },
          { 
            header: 'Category / Ref', 
            accessorKey: 'category',
            sortable: true,
            cell: (item: any) => (
               <div className="flex flex-col">
                 <span className="font-medium text-gray-900">{item.category}</span>
                 {item.referenceModule && (
                    <span className="text-xs text-gray-500">{item.referenceModule}: {item.referenceId}</span>
                 )}
               </div>
            )
          },
          { 
            header: 'Description', 
            accessorKey: 'description',
            cell: (item: any) => <span className="text-gray-600 text-sm truncate max-w-[200px] block" title={item.description}>{item.description}</span>
          },
          { 
            header: 'Amount', 
            accessorKey: 'amount',
            sortable: true,
            cell: (item: any) => (
              <span className={`font-semibold ${item.entryType === 'Income' ? 'text-green-600' : 'text-gray-900'}`}>
                {item.entryType === 'Income' ? '+' : '-'}${item.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </span>
            )
          },
          { 
            header: 'Status & Method', 
            accessorKey: 'paymentStatus',
            cell: (item: any) => (
               <div className="flex flex-col gap-1 items-start">
                  <StatusBadge status={item.paymentStatus} />
                  <span className="text-xs text-gray-500 font-medium">{item.paymentMethod}</span>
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
                <button onClick={() => onUpload(item)} className="text-gray-400 hover:text-gray-800 transition-colors" title="Upload Document">
                  <UploadCloud className="h-4 w-4" />
                </button>
                <button onClick={() => onDelete(item)} className="text-gray-400 hover:text-red-600 transition-colors" title="Delete">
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
