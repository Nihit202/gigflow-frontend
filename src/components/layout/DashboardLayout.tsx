import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  LogOut,
  Moon,
  Sun,
  Menu,
  X,
  Zap,
} from 'lucide-react';
import { useState } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useThemeStore } from '@/store/themeStore';
import { cn, getInitials } from '@/utils';

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuthStore();
  const { isDark, toggle } = useThemeStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/leads', icon: Users, label: 'Leads' },
  ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-6 py-6 border-b border-ink-100 dark:border-ink-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-ink-950 dark:bg-gold-400 rounded-lg flex items-center justify-center">
            <Zap size={16} className="text-white dark:text-ink-950" />
          </div>
          <div>
            <p className="font-display text-lg font-semibold text-ink-950 dark:text-ink-50 leading-none">
              GigFlow
            </p>
            <p className="text-[10px] font-mono text-ink-400 dark:text-ink-500 uppercase tracking-widest mt-0.5">
              Smart Leads
            </p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-ink-950 dark:bg-gold-400 text-white dark:text-ink-950'
                  : 'text-ink-600 dark:text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800'
              )
            }
          >
            <Icon size={17} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* User */}
      <div className="px-4 py-4 border-t border-ink-100 dark:border-ink-800 space-y-2">
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="w-8 h-8 rounded-full bg-gold-100 dark:bg-gold-900/40 flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-semibold text-gold-700 dark:text-gold-300">
              {user ? getInitials(user.name) : 'U'}
            </span>
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-ink-900 dark:text-ink-100 truncate">
              {user?.name}
            </p>
            <p className="text-xs text-ink-400 dark:text-ink-500 capitalize">{user?.role}</p>
          </div>
        </div>
        <div className="flex gap-1">
          <button
            onClick={toggle}
            className="btn-ghost flex-1 justify-center"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button
            onClick={handleLogout}
            className="btn-ghost flex-1 justify-center text-crimson-600 dark:text-crimson-400 hover:bg-crimson-50 dark:hover:bg-crimson-900/20"
          >
            <LogOut size={15} />
            <span className="text-xs">Logout</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-ink-50 dark:bg-[#141210] overflow-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-56 bg-white dark:bg-ink-900 border-r border-ink-100 dark:border-ink-800 flex-shrink-0">
        <SidebarContent />
      </aside>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-ink-950/50 backdrop-blur-sm md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Mobile sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-ink-900 shadow-2xl md:hidden transition-transform duration-300',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <button
          onClick={() => setSidebarOpen(false)}
          className="absolute top-4 right-4 btn-ghost p-1.5"
        >
          <X size={18} />
        </button>
        <SidebarContent />
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile topbar */}
        <header className="md:hidden flex items-center justify-between px-4 py-3 bg-white dark:bg-ink-900 border-b border-ink-100 dark:border-ink-800">
          <button onClick={() => setSidebarOpen(true)} className="btn-ghost p-1.5">
            <Menu size={20} />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-ink-950 dark:bg-gold-400 rounded-md flex items-center justify-center">
              <Zap size={12} className="text-white dark:text-ink-950" />
            </div>
            <span className="font-display font-semibold text-ink-950 dark:text-ink-50">
              GigFlow
            </span>
          </div>
          <button onClick={toggle} className="btn-ghost p-1.5">
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <div className="page-enter">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
