import { ArrowDownRight, ArrowUpRight, Wrench, RefreshCcw, XOctagon } from 'lucide-react';
import Table from '../tables/Table';

export default function StockMovementTable({ data }: { data: any[] }) {
  
  const getMovementIcon = (type: string) => {
    switch(type) {
      case 'Purchase IN': return <ArrowDownRight className="h-4 w-4 text-green-600" />;
      case 'Sales OUT': return <ArrowUpRight className="h-4 w-4 text-red-600" />;
      case 'Manual Adjustment': return <Wrench className="h-4 w-4 text-blue-600" />;
      case 'Returned Stock': return <RefreshCcw className="h-4 w-4 text-orange-600" />;
      case 'Damaged Stock': return <XOctagon className="h-4 w-4 text-gray-600" />;
      default: return null;
    }
  };

  const getMovementColor = (type: string) => {
    if (type === 'Purchase IN' || type === 'Returned Stock') return 'text-green-600 bg-green-50';
    if (type === 'Sales OUT' || type === 'Damaged Stock') return 'text-red-600 bg-red-50';
    return 'text-blue-600 bg-blue-50';
  };

  return (
    <div className="w-full">
      <Table
        data={data}
        keyExtractor={(item: any) => item.movementId}
        columns={[
          {
            header: 'Type',
            accessorKey: 'movementType',
            cell: (item: any) => (
              <div className="flex items-center gap-2">
                 <div className={`p-1.5 rounded-full ${getMovementColor(item.movementType)}`}>
                   {getMovementIcon(item.movementType)}
                 </div>
                 <span className="font-medium text-gray-900">{item.movementType}</span>
              </div>
            )
          },
          { 
            header: 'Product Name', 
            accessorKey: 'productName',
            cell: (item: any) => <span className="font-semibold text-gray-900">{item.productName}</span>
          },
          { 
            header: 'Qty', 
            accessorKey: 'quantity',
            cell: (item: any) => (
              <span className={`font-bold ${item.quantity > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {item.quantity > 0 ? '+' : ''}{item.quantity}
              </span>
            )
          },
          { header: 'Reference ID', accessorKey: 'referenceId' },
          { header: 'Source Module', accessorKey: 'sourceModule', cell: (item: any) => <span className="text-gray-500 font-medium">{item.sourceModule}</span> },
          { header: 'Date', accessorKey: 'createdAt' },
          { header: 'Created By', accessorKey: 'createdBy', cell: (item: any) => <span className="text-sm font-medium text-gray-600">{item.createdBy}</span> }
        ]}
      />
    </div>
  );
}
