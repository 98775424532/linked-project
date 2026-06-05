import { Eye, Edit, Box, Upload, Trash2 } from 'lucide-react';
import Table, { SortDescriptor } from '../tables/Table';
import PurchaseStatusBadge from './PurchaseStatusBadge';

interface PurchaseTableProps {
  data: any[];
  onView: (item: any) => void;
  onReceive: (item: any) => void;
  onUpload: (item: any) => void;
  onSort?: (key: string, multi: boolean) => void;
  sortState?: SortDescriptor[];
}

export default function PurchaseTable({ data, onView, onReceive, onUpload, onSort, sortState }: PurchaseTableProps) {
  return (
    <div className="w-full">
      <Table
        data={data}
        keyExtractor={(item: any) => item.poNumber}
        onSort={onSort}
        sortState={sortState}
        columns={[
          { 
            header: 'PO Number', 
            accessorKey: 'poNumber',
            sortable: true,
            cell: (item: any) => <span className="font-semibold text-gray-900">{item.poNumber}</span>
          },
          { header: 'Vendor Name', accessorKey: 'vendorName', sortable: true },
          { header: 'Order Date', accessorKey: 'orderDate', sortable: true },
          { header: 'Expected', accessorKey: 'expectedDate', sortable: true },
          { 
            header: 'Total Amount', 
            accessorKey: 'totalAmount',
            sortable: true,
            cell: (item: any) => <span className="font-medium text-gray-900">${item.totalAmount.toFixed(2)}</span>
          },
          { 
            header: 'Status', 
            accessorKey: 'status',
            sortable: true,
            cell: (item: any) => <PurchaseStatusBadge status={item.status} />
          },
          { 
            header: 'Payment Status', 
            accessorKey: 'paymentStatus',
            sortable: true,
            cell: (item: any) => <PurchaseStatusBadge status={item.paymentStatus} />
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
                {item.status !== 'Received' && (
                  <button onClick={() => onReceive(item)} className="text-gray-400 hover:text-green-600 transition-colors" title="Receive Goods">
                    <Box className="h-4 w-4" />
                  </button>
                )}
                <button onClick={() => onUpload(item)} className="text-gray-400 hover:text-indigo-600 transition-colors" title="Upload Document">
                  <Upload className="h-4 w-4" />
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
