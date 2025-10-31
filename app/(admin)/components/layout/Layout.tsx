import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const getPageTitle = (pathname: string): string => {
  const titles: Record<string, string> = {
    '/': 'Dashboard',
    '/consultants': 'Consultants',
    '/customers': 'Customers',
    '/services': 'Services',
    '/finance': 'Finance & Settlements',
    '/support': 'Support & Disputes',
    '/users': 'Users & Roles',
    '/settings': 'Settings',
    '/audit': 'Audit Logs',
  };

  return titles[pathname] || 'Bizpole Admin';
};

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const location = useLocation();
  const pageTitle = getPageTitle(location.pathname);

  return (
    <div className="flex h-screen bg-bp-grey-100">
      <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar 
          title={pageTitle} 
          unreadNotifications={3}
          onNotificationClick={() => {/* Handle notification click */}}
        />
        
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto px-6 py-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};