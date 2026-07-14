import React, { useState } from 'react';
import { Search, Bell, Mail, Calendar, Menu, LogOut, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Header = ({ onMenuClick }) => {
  const { user, logout } = useAuth();
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  // Get current date formatted like "Tuesday, July 14, 2026"
  const formattedDate = new Date('2026-07-14T00:00:00Z').toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-6 shadow-sm sticky top-0 z-30">
      
      {/* Left: Mobile hamburger & Title */}
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 lg:hidden"
        >
          <Menu className="h-6 w-6" />
        </button>
        <h2 className="text-xl font-bold text-slate-800 tracking-tight hidden sm:block">Admin Dashboard</h2>
      </div>

      {/* Center: Search input */}
      <div className="flex-1 max-w-md mx-8 hidden md:block">
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search anything..."
            className="w-full rounded-2xl border border-slate-200/80 bg-slate-50 pl-11 pr-4 py-2.5 text-sm outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
          />
        </div>
      </div>

      {/* Right: Notifications & User Profile */}
      <div className="flex items-center gap-5 sm:gap-6">
        
        {/* Notifications Icon with Badge */}
        <button className="relative rounded-xl p-2.5 text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-colors border border-slate-100">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-white animate-pulse">
            8
          </span>
        </button>

        {/* Messages Icon with Badge */}
        <button className="relative rounded-xl p-2.5 text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-colors border border-slate-100">
          <Mail className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-white">
            5
          </span>
        </button>

        {/* Date Display */}
        <div className="hidden lg:flex items-center gap-2 rounded-xl border border-slate-100 px-4 py-2.5 text-sm text-slate-600 bg-slate-50">
          <Calendar className="h-4 w-4 text-slate-400" />
          <span className="font-medium text-xs">{formattedDate}</span>
        </div>

        {/* Vertical Divider */}
        <div className="h-8 w-px bg-slate-200 hidden sm:block" />

        {/* User Profile Info */}
        <div className="relative">
          <button 
            onClick={() => setShowProfileDropdown(!showProfileDropdown)}
            className="flex items-center gap-3 text-left focus:outline-none hover:opacity-90 transition-opacity"
          >
            <div className="h-10 w-10 overflow-hidden rounded-full border-2 border-blue-500/20 bg-slate-100 shadow-sm">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=100&auto=format&fit=crop"
                alt="Profile"
                className="h-full w-full object-cover"
                onError={(e) => {
                  e.target.src = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop";
                }}
              />
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-bold text-slate-800 leading-tight">
                {user ? user.name : 'Admin'}
              </p>
              <p className="text-xs text-slate-400 font-medium">
                {user ? (user.role === 'admin' ? 'Super Admin' : user.role) : 'Super Admin'}
              </p>
            </div>
            <ChevronDown className="h-4 w-4 text-slate-400 hidden sm:block" />
          </button>

          {/* Profile Dropdown */}
          {showProfileDropdown && (
            <div className="absolute right-0 mt-3.5 w-48 rounded-2xl border border-slate-100 bg-white p-2 shadow-xl ring-1 ring-black/5 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-3.5 py-2.5 border-b border-slate-50">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">My Profile</p>
                <p className="text-sm font-bold text-slate-700 mt-0.5 truncate">{user?.email || 'admin@klariti.com'}</p>
              </div>
              <button
                onClick={() => {
                  setShowProfileDropdown(false);
                  logout();
                }}
                className="flex w-full items-center gap-3.5 rounded-xl px-3.5 py-3 text-sm font-medium text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors mt-1"
              >
                <LogOut className="h-4.5 w-4.5" />
                <span>Log Out</span>
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  );
};

export default Header;
