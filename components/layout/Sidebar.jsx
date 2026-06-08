'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { SIDEBAR_MENUS } from '@/lib/roles';
import {
  LayoutDashboard, Bell, Users, Clock, CalendarOff, Banknote,
  FileText, Folder, CheckSquare, Megaphone, Target, Receipt,
  Package, ImageIcon, BarChart3, Settings, X, ChevronRight
} from 'lucide-react';

const ICON_MAP = {
  LayoutDashboard, Bell, Users, Clock, CalendarOff, Banknote,
  FileText, Folder, CheckSquare, Megaphone, Target, Receipt,
  Package, ImageIcon, BarChart3, Settings,
};

export default function Sidebar({ open, onClose }) {
  const { user } = useAuth();
  const pathname = usePathname();
  const menus = SIDEBAR_MENUS[user?.role] || [];

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div className="fixed inset-0 bg-black/50 z-20 lg:hidden" onClick={onClose} />
      )}

      {/* Sidebar */}
      <aside className={`
        ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:w-0 lg:opacity-0'}
        fixed lg:static inset-y-0 left-0 z-30 lg:z-auto
        w-64 flex-shrink-0
        bg-gradient-to-b from-blue-900 to-blue-950
        flex flex-col transition-all duration-300 ease-in-out
        ${open ? 'lg:w-64 lg:opacity-100' : 'lg:w-0 lg:overflow-hidden'}
      `}>
        {/* Logo */}
        <div className="flex items-center justify-between px-4 py-5 border-b border-blue-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-blue-900 font-bold text-xs">GPS</span>
            </div>
            <div>
              <div className="text-white font-bold text-sm leading-tight">GPSFDK</div>
              <div className="text-blue-300 text-xs">ERP System</div>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden text-blue-300 hover:text-white">
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto scrollbar-hide px-3 py-4 space-y-5">
          {menus.map((group) => (
            <div key={group.group}>
              <p className="text-blue-400 text-xs font-semibold uppercase tracking-wider px-3 mb-1.5">{group.group}</p>
              <ul className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = ICON_MAP[item.icon] || ChevronRight;
                  const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
                  return (
                    <li key={item.href}>
                      <Link href={item.href} className={`sidebar-item ${isActive ? 'sidebar-item-active' : 'sidebar-item-inactive'}`}>
                        <Icon size={17} />
                        <span>{item.label}</span>
                        {isActive && <ChevronRight size={14} className="ml-auto opacity-70" />}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* User info */}
        <div className="px-3 py-3 border-t border-blue-800">
          <Link href="/profile" className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/10 transition-colors">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              {user?.name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
            </div>
            <div className="min-w-0">
              <p className="text-white text-xs font-medium truncate">{user?.name}</p>
              <p className="text-blue-400 text-xs truncate">{user?.department}</p>
            </div>
          </Link>
        </div>
      </aside>
    </>
  );
}
