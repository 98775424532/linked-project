import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type StatusType = 'Draft' | 'Sent' | 'Received' | 'Pending Payment' | 'Payment Done' | 'Cancelled';

export default function PurchaseStatusBadge({ status }: { status: StatusType | string }) {
  const getStatusColor = (s: string) => {
    switch (s) {
      case 'Draft': return 'bg-gray-100 text-gray-800 ring-gray-600/20';
      case 'Sent': return 'bg-blue-50 text-blue-700 ring-blue-600/20';
      case 'Received': return 'bg-green-50 text-green-700 ring-green-600/20';
      case 'Pending Payment': return 'bg-yellow-50 text-yellow-800 ring-yellow-600/20';
      case 'Payment Done': return 'bg-emerald-50 text-emerald-700 ring-emerald-600/20';
      case 'Cancelled': return 'bg-red-50 text-red-700 ring-red-600/20';
      default: return 'bg-gray-50 text-gray-600 ring-gray-500/20';
    }
  };

  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset whitespace-nowrap w-fit shrink-0", getStatusColor(status))}>
      {status}
    </span>
  );
}
