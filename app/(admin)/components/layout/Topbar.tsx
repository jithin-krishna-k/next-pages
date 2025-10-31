import React, { useState } from 'react';
import { Search, Bell, User, LogOut, Settings } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Badge } from '../ui/Badge';
import { cn } from '../../utils/cn';

interface TopbarProps {
  title: string;
  unreadNotifications?: number;
  onNotificationClick?: () => void;
}

export const Topbar: React.FC<TopbarProps> = ({ 
  title, 
  unreadNotifications = 0,
  onNotificationClick 
}) => {
  const [searchValue, setSearchValue] = useState('');
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <header className="bg-bp-white border-b border-bp-grey-200 px-6 py-5 shadow-sm">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Page Title */}
        <div>
          <h1 className="text-bp-h2 font-semibold text-bp-black">{title}</h1>
        </div>

        {/* Right Side */}
        <div className="flex items-center space-x-6">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-bp-grey-500" />
            <Input
              placeholder="Quick search..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="pl-10 w-80"
            />
          </div>

          {/* Notifications */}
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              onClick={onNotificationClick}
              className="relative p-2"
              aria-label="Open notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadNotifications > 0 && (
                <Badge
                  variant="warning"
                  size="sm"
                  className="absolute -top-1 -right-1 min-w-5 h-5 text-xs"
                >
                  {unreadNotifications > 9 ? '9+' : unreadNotifications}
                </Badge>
              )}
            </Button>
          </div>

          {/* User Menu */}
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center space-x-2 p-2"
              aria-label="Open user menu"
            >
              <div className="w-8 h-8 bg-bp-yellow rounded-full flex items-center justify-center">
                <span className="text-bp-black font-semibold text-sm">SJ</span>
              </div>
              <span className="text-bp-body font-medium">Sarah Johnson</span>
            </Button>

            {showUserMenu && (
              <div className="absolute right-0 top-12 bg-bp-white border border-bp-grey-200 rounded-bp shadow-bp-card-hover py-2 w-56 z-10">
                <div className="px-4 py-3 border-b border-bp-grey-200">
                  <p className="text-bp-body font-medium text-bp-black">Sarah Johnson</p>
                  <p className="text-bp-small text-bp-grey-500">sarah@bizpole.com</p>
                  <Badge variant="success" size="sm" className="mt-1">Super Admin</Badge>
                </div>
                <div className="py-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start px-4 py-3 text-bp-body hover:bg-bp-grey-100"
                  >
                    <Settings className="w-4 h-4 mr-3" />
                    Profile Settings
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-start px-4 py-3 text-bp-body text-bp-red hover:bg-bp-red hover:bg-opacity-10"
                  >
                    <LogOut className="w-4 h-4 mr-3" />
                    Sign Out
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};