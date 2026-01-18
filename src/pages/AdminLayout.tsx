import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { LayoutDashboard, Package, Receipt, Users, BarChart3, LogOut } from 'lucide-react';

export default function AdminLayout() {
  const { signOut, profile } = useAuth();
  const navigate = useNavigate();

  async function handleSignOut() {
    await signOut();
    navigate('/admin/login');
  }

  const navItems = [
    { to: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/admin/inventory', label: 'Inventory', icon: Package },
    { to: '/admin/sales', label: 'Sales History', icon: Receipt },
    { to: '/admin/users', label: 'Users', icon: Users },
    { to: '/admin/reports', label: 'Reports', icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen bg-[#1a1d24] noise-texture flex">
      <aside className="w-60 bg-[#2d3139] border-r border-[#4a4f5c] flex flex-col">
        <div className="p-6 border-b border-[#4a4f5c]">
          <h1 className="font-syne text-2xl font-bold text-white tracking-tight">
            POS Admin
          </h1>
          <p className="text-[#8b92a8] text-sm mt-1 font-mono">
            {profile?.email}
          </p>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/admin'}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 font-grotesk ${
                    isActive
                      ? 'bg-[#00d9ff]/10 text-[#00d9ff] border-l-3 border-[#00d9ff]'
                      : 'text-[#8b92a8] hover:bg-[#1a1d24] hover:text-white'
                  }`
                }
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#4a4f5c]">
          <Button
            onClick={handleSignOut}
            variant="ghost"
            className="w-full justify-start text-[#8b92a8] hover:text-white hover:bg-[#1a1d24] font-grotesk"
          >
            <LogOut className="h-5 w-5 mr-3" />
            Sign Out
          </Button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}
