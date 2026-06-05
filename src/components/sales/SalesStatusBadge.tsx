import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function SalesStatusBadge({ status }: { status: string }) {
  const getStatusColor = (s: string) => {
    switch (s) {
      case 'Draft': return 'bg-gray-100 text-gray-800 ring-gray-600/20';
      case 'Confirmed': return 'bg-blue-50 text-blue-700 ring-blue-600/20';
      case 'Packed': return 'bg-orange-50 text-orange-700 ring-orange-600/20';
      case 'Out For Delivery': return 'bg-purple-50 text-purple-700 ring-purple-600/20';
      case 'Delivered': return 'bg-green-50 text-green-700 ring-green-600/20';
      case 'Cancelled': return 'bg-red-50 text-red-700 ring-red-600/20';
      case 'Pending': return 'bg-yellow-50 text-yellow-800 ring-yellow-600/20';
      case 'Partial': return 'bg-indigo-50 text-indigo-700 ring-indigo-600/20';
      case 'Paid': return 'bg-emerald-50 text-emerald-700 ring-emerald-600/20';
      case 'Refunded': return 'bg-gray-100 text-gray-700 ring-gray-600/20';
      default: return 'bg-gray-50 text-gray-600 ring-gray-500/20';
    }
  };

  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset whitespace-nowrap w-fit shrink-0", getStatusColor(status))}>
      {status}
    </span>
  );
}
