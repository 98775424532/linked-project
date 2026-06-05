import { type ReactNode } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';

export interface SortDescriptor {
  key: string;
  direction: 'asc' | 'desc';
}

export interface Column<T> {
  header: string;
  accessorKey: keyof T | string;
  cell?: (item: T) => ReactNode;
  sortable?: boolean;
}

interface TableProps<T> {
  data: T[];
  columns: Column<T>[];
  keyExtractor: (item: T) => string | number;
  onSort?: (key: string, multi: boolean) => void;
  sortState?: SortDescriptor[];
}

export default function Table<T>({ data, columns, keyExtractor, onSort, sortState = [] }: TableProps<T>) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            {columns.map((col, i) => {
              const sortInfo = sortState.find((s) => s.key === col.accessorKey);
              const sortIndex = sortState.length > 1 ? sortState.findIndex((s) => s.key === col.accessorKey) + 1 : null;

              return (
                <th
                  key={i}
                  scope="col"
                  className={`px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 ${col.sortable ? 'cursor-pointer hover:bg-gray-100 select-none' : ''}`}
                  onClick={(e) => {
                    if (col.sortable && onSort) {
                      onSort(col.accessorKey as string, e.shiftKey);
                    }
                  }}
                >
                  <div className="flex items-center gap-1 group">
                    {col.header}
                    {col.sortable && (
                      <span className="inline-flex flex-col text-gray-400">
                        {sortInfo?.direction === 'desc' ? (
                          <div className="flex items-center gap-0.5 text-blue-600">
                            <ArrowDown className="h-3 w-3" />
                            {sortIndex && <span className="text-[10px] leading-none">{sortIndex}</span>}
                          </div>
                        ) : sortInfo?.direction === 'asc' ? (
                          <div className="flex items-center gap-0.5 text-blue-600">
                            <ArrowUp className="h-3 w-3" />
                            {sortIndex && <span className="text-[10px] leading-none">{sortIndex}</span>}
                          </div>
                        ) : (
                          <ArrowUp className="h-3 w-3 opacity-0 group-hover:opacity-50 transition-opacity" />
                        )}
                      </span>
                    )}
                  </div>
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 bg-white">
          {data.length > 0 ? (
            data.map((item) => (
              <tr key={keyExtractor(item)} className="hover:bg-gray-50 transition-colors">
                {columns.map((col, i) => (
                  <td key={i} className="whitespace-nowrap px-6 py-4 text-sm text-gray-700">
                    {col.cell ? col.cell(item) : (item as any)[col.accessorKey]}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="px-6 py-8 text-center text-sm text-gray-500">
                No data available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
