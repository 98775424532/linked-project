import { Eye, Edit, FileText, CheckCircle, UploadCloud, Trash2 } from 'lucide-react';
import Table, { SortDescriptor } from '../tables/Table';
import SalesStatusBadge from './SalesStatusBadge';

interface SalesTableProps {
  data: any[];
  onView: (item: any) => void;
  onCreateInvoice: (item: any) => void;
  onUpload: (item: any) => void;
  onDelivered: (item: any) => void;
  onSort?: (key: string, multi: boolean) => void;
  sortState?: SortDescriptor[];
}

export default function SalesTable({ data, onView, onCreateInvoice, onUpload, onDelivered, onSort, sortState }: SalesTableProps) {
  return (
    <div className="w-full">
      <Table
        data={data}
        keyExtractor={(item: any) => item.salesOrderNumber}
        onSort={onSort}
        sortState={sortState}
        columns={[
          { 
            header: 'SO Number', 
            accessorKey: 'salesOrderNumber',
            sortable: true,
            cell: (item: any) => <span className="font-semibold text-gray-900">{item.salesOrderNumber}</span>
          },
          { header: 'Customer', accessorKey: 'customerName', sortable: true },
          { header: 'Type', accessorKey: 'salesType', sortable: true },
          { header: 'Date', accessorKey: 'salesDate', sortable: true },
          { header: 'Delivery Method', accessorKey: 'deliveryMethod' },
          { 
            header: 'Total', 
            accessorKey: 'totalAmount',
            sortable: true,
            cell: (item: any) => <span className="font-medium text-gray-900">${item.totalAmount.toFixed(2)}</span>
          },
          { 
            header: 'Payment', 
            accessorKey: 'paymentStatus',
            sortable: true,
            cell: (item: any) => <SalesStatusBadge status={item.paymentStatus} />
          },
          { 
            header: 'Delivery', 
            accessorKey: 'deliveryStatus',
            sortable: true,
            cell: (item: any) => <SalesStatusBadge status={item.deliveryStatus} />
          },
          {
            header: 'Actions',
            accessorKey: 'actions',
            cell: (item: any) => (
              <div className="flex items-center gap-3">
                <button onClick={() => onView(item)} className="text-gray-400 hover:text-blue-600 transition-colors" title="View Details">
                  <Eye className="h-4 w-4" />
                </button>
                <button className="text-gray-400 hover:text-blue-600 transition-colors" title="Edit">
                  <Edit className="h-4 w-4" />
                </button>
                <button onClick={() => onCreateInvoice(item)} className="text-gray-400 hover:text-indigo-600 transition-colors" title="Create Invoice">
                  <FileText className="h-4 w-4" />
                </button>
                {item.deliveryStatus !== 'Delivered' && item.deliveryStatus !== 'Cancelled' && (
                  <button onClick={() => onDelivered(item)} className="text-gray-400 hover:text-green-600 transition-colors" title="Mark Delivered">
                    <CheckCircle className="h-4 w-4" />
                  </button>
                )}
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
