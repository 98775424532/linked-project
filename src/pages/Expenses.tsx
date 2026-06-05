import { Receipt, Plus } from 'lucide-react';
import EmptyState from '../components/shared/EmptyState';

export default function Expenses() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">Expenses</h1>
          <p className="text-sm text-gray-500 mt-1">Manage operational costs and employee reimbursements.</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors">
          <Plus className="h-4 w-4" />
          Record Expense
        </button>
      </div>

      <EmptyState
        title="No expenses found"
        description="Record your first business expense to track spending."
        icon={<Receipt className="h-6 w-6" />}
        action={
          <button className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 transition-colors">
            <Plus className="h-4 w-4" />
            Add Expense
          </button>
        }
      />
    </div>
  );
}
