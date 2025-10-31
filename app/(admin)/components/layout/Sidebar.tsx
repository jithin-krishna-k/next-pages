import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  UserCircle,
  FileCheck, 
  DollarSign,
  HeadphonesIcon,
  UserCheck,
  Settings, 
  FileText,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../utils/cn';
import { Button } from '../ui/Button';

interface SidebarItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
}

const sidebarItems: SidebarItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, href: '/' },
  { id: 'consultants', label: 'Consultants', icon: Users, href: '/consultants' },
  { id: 'customers', label: 'Customers', icon: UserCircle, href: '/customers' },
  { id: 'services', label: 'Services', icon: FileCheck, href: '/services' },
  { id: 'finance', label: 'Finance', icon: DollarSign, href: '/finance' },
  { id: 'support', label: 'Support', icon: HeadphonesIcon, href: '/support' },
  { id: 'users', label: 'Users', icon: UserCheck, href: '/users' },
  { id: 'settings', label: 'Settings', icon: Settings, href: '/settings' },
  { id: 'audit', label: 'Audit', icon: FileText, href: '/audit' },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle }) => {
  const location = useLocation();

  return (
    <div
      className={cn(
        'bg-bp-white border-r border-bp-grey-200 transition-all duration-300 flex flex-col',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Header */}
      <div className="p-4 border-b border-bp-grey-200 flex items-center justify-between">
        {!collapsed && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-bp-yellow rounded-lg flex items-center justify-center">
              <span className="text-bp-black font-bold text-sm">B</span>
            </div>
            <span className="text-bp-h3 font-semibold text-bp-black">Bizpole</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggle}
          className="p-1"
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {sidebarItems.map((item) => {
          const isActive = location.pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.id}
              to={item.href}
              className={cn(
                'flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors',
                'hover:bg-bp-grey-100 focus:outline-none focus:ring-2 focus:ring-bp-yellow focus:ring-opacity-30',
                isActive && 'bg-bp-yellow bg-opacity-10 text-bp-black border border-bp-yellow border-opacity-30',
                !isActive && 'text-bp-grey-500 hover:text-bp-black',
                collapsed && 'justify-center'
              )}
              title={collapsed ? item.label : undefined}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && (
                <span className="text-bp-body font-medium">{item.label}</span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-bp-grey-200">
        {!collapsed && (
          <div className="text-bp-small text-bp-grey-500">
            <p>Super Admin Panel</p>
            <p>v1.0.0</p>
          </div>
        )}
      </div>
    </div>
  );
};