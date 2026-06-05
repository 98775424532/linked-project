import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  ShoppingCart, 
  BadgeDollarSign, 
  Package2, 
  Receipt, 
  BarChart3, 
  Settings,
  X,
  Store
} from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Purchases', href: '/purchases', icon: ShoppingCart },
  { name: 'Sales', href: '/sales', icon: BadgeDollarSign },
  { name: 'Inventory', href: '/inventory', icon: Package2 },
  { name: 'Finance', href: '/finance', icon: Receipt },
  { name: 'Reports', href: '/reports', icon: BarChart3 },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export default function Sidebar() {
  const { pathname } = useLocation();
  const { closeSidebar } = useAppContext();

  return (
    <div className="flex h-full flex-col shadow-sm">
      {/* Logo & Header */}
      <div className="flex h-[72px] items-center justify-between px-6 border-b border-gray-800 shrink-0">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
            <Store className="h-5 w-5" />
          </div>
          <span className="text-xl font-semibold text-white tracking-tight">RetailFlow ERP</span>
        </Link>
        <button 
          onClick={closeSidebar}
          className="lg:hidden text-gray-400 hover:text-white transition-colors"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.name}
              to={item.href}
              onClick={() => {
                if (window.innerWidth < 1024) {
                  closeSidebar();
                }
              }}
              className={cn(
                'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200',
                isActive 
                  ? 'bg-blue-600 text-white shadow-sm' 
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              )}
            >
              <item.icon
                className={cn(
                  'h-5 w-5 shrink-0 transition-colors',
                  isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'
                )}
                aria-hidden="true"
              />
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* User Section (Bottom) */}
      <div className="p-4 border-t border-gray-800 shrink-0">
        <div className="flex items-center gap-3 rounded-xl hover:bg-gray-800 p-2 transition-colors cursor-pointer">
          <div className="h-9 w-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold shrink-0">
            JD
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-semibold text-white truncate">John Doe</span>
            <span className="text-xs text-gray-400 truncate">Admin Workspace</span>
          </div>
        </div>
      </div>
    </div>
  );
}
