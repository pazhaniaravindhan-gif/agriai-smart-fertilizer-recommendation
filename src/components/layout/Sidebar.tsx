import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import { 
  Sprout, 
  Home,
  LayoutDashboard, 
  Tractor, 
  Sparkles, 
  FlaskConical, 
  History, 
  ShieldCheck, 
  User, 
  Menu, 
  X, 
  LogOut,
  ChevronDown,
  Settings,
  ChevronRight,
  Sparkle
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { user, switchRole, isLoggedIn, logout } = useUser();
  const location = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  const navLinks = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'My Farms', path: '/farms', icon: Tractor },
    { name: 'New Recommendation', path: '/recommendation', icon: Sparkles, highlight: true },
    { name: 'Fertilizers', path: '/fertilizers', icon: FlaskConical },
    { name: 'History', path: '/history', icon: History },
    { name: 'Reviews', path: '/expert/reviews', icon: ShieldCheck },
    { name: 'Admin', path: '/admin', icon: Settings },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-stone-200/80 w-64 lg:w-72">
      {/* Brand Header */}
      <div className="p-5 border-b border-stone-100">
        <Link 
          to="/" 
          onClick={() => setIsMobileOpen(false)}
          className="flex items-center gap-3 group"
        >
          <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-sm group-hover:bg-emerald-700 transition-colors shrink-0">
            <Sprout className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-extrabold text-stone-900 tracking-tight font-['Outfit',sans-serif]">AgriAI</span>
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase shrink-0">SMART AI</span>
            </div>
            <p className="text-[11px] text-stone-500 font-medium truncate">Smart Fertilizer Recommendation</p>
          </div>
        </Link>
      </div>

      {/* CTA Button */}
      <div className="px-4 pt-4 pb-2">
        <Link
          to="/recommendation"
          onClick={() => setIsMobileOpen(false)}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs font-bold shadow-xs transition-all transform hover:-translate-y-0.5"
        >
          <Sparkles className="w-4 h-4 text-emerald-200" />
          <span>New Recommendation</span>
        </Link>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
        <div className="px-3 py-1.5 text-[10px] font-bold tracking-wider text-stone-400 uppercase">
          Navigation Menu
        </div>
        {navLinks.map((link) => {
          const active = isActive(link.path);
          const Icon = link.icon;
          return (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsMobileOpen(false)}
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                active
                  ? 'bg-emerald-50 text-emerald-800 font-bold border border-emerald-200/60 shadow-xs'
                  : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100/70 border border-transparent'
              } ${link.highlight && !active ? 'bg-emerald-50/40 text-emerald-700' : ''}`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-emerald-600' : 'text-stone-500'}`} />
                <span className="truncate">{link.name}</span>
              </div>
              {active && <ChevronRight className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
            </Link>
          );
        })}
      </div>

      {/* Role Switcher Widget */}
      <div className="p-3 border-t border-stone-100 bg-stone-50/50">
        <div className="relative">
          <button
            onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
            className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-white hover:bg-stone-100 text-xs font-semibold text-stone-700 transition-colors border border-stone-200 shadow-2xs"
            title="Switch preview persona (Farmer, Expert, Admin)"
          >
            <div className="flex items-center gap-2 truncate">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0"></span>
              <span className="truncate">Role: <strong className="text-stone-900">{user.userType}</strong></span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-stone-400 shrink-0" />
          </button>

          {isRoleDropdownOpen && (
            <div className="absolute bottom-full left-0 mb-2 w-full bg-white rounded-xl shadow-lg border border-stone-200 py-1.5 z-50 text-xs">
              <div className="px-3 py-1 font-semibold text-stone-400 text-[10px] uppercase">Switch Persona</div>
              <button
                onClick={() => { switchRole('Farmer'); setIsRoleDropdownOpen(false); }}
                className={`w-full text-left px-3 py-2 hover:bg-stone-50 flex items-center justify-between ${user.userType === 'Farmer' ? 'font-bold text-emerald-700 bg-emerald-50/50' : 'text-stone-700'}`}
              >
                <span>🌾 Farmer (Devraj)</span>
                {user.userType === 'Farmer' && <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded">Active</span>}
              </button>
              <button
                onClick={() => { switchRole('Agricultural Expert'); setIsRoleDropdownOpen(false); }}
                className={`w-full text-left px-3 py-2 hover:bg-stone-50 flex items-center justify-between ${user.userType === 'Agricultural Expert' ? 'font-bold text-blue-700 bg-blue-50/50' : 'text-stone-700'}`}
              >
                <span>🔬 Expert Agronomist</span>
                {user.userType === 'Agricultural Expert' && <span className="text-[10px] bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded">Active</span>}
              </button>
              <button
                onClick={() => { switchRole('Admin'); setIsRoleDropdownOpen(false); }}
                className={`w-full text-left px-3 py-2 hover:bg-stone-50 flex items-center justify-between ${user.userType === 'Admin' ? 'font-bold text-stone-900 bg-stone-100' : 'text-stone-700'}`}
              >
                <span>⚙️ Platform Admin</span>
                {user.userType === 'Admin' && <span className="text-[10px] bg-stone-200 text-stone-900 px-1.5 py-0.5 rounded">Active</span>}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* User Profile Footer */}
      <div className="p-3 border-t border-stone-200/80 bg-white">
        {isLoggedIn ? (
          <div className="flex items-center justify-between gap-2 p-1.5 rounded-xl hover:bg-stone-50 transition-colors">
            <Link
              to="/profile"
              onClick={() => setIsMobileOpen(false)}
              className="flex items-center gap-2.5 min-w-0 flex-1"
            >
              <img
                src={user.avatarUrl || 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=100&auto=format&fit=crop&q=80'}
                alt={user.name}
                className="w-9 h-9 rounded-xl object-cover border border-emerald-200 shrink-0"
              />
              <div className="text-left min-w-0">
                <p className="text-xs font-bold text-stone-900 truncate">{user.name.split(' ')[0]}</p>
                <p className="text-[10px] text-stone-500 truncate">{user.userType}</p>
              </div>
            </Link>
            <button
              onClick={() => logout()}
              title="Logout"
              className="p-1.5 rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link 
              to="/login" 
              onClick={() => setIsMobileOpen(false)}
              className="flex-1 py-2 text-center text-xs font-bold text-stone-700 hover:bg-stone-100 rounded-xl"
            >
              Login
            </Link>
            <Link
              to="/register"
              onClick={() => setIsMobileOpen(false)}
              className="flex-1 py-2 text-center text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 rounded-xl shadow-xs"
            >
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (Sticky fixed side column) */}
      <aside className="hidden md:flex flex-col h-screen sticky top-0 shrink-0 z-30 shadow-xs">
        {sidebarContent}
      </aside>

      {/* Mobile Top Header */}
      <div className="md:hidden sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200 px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white">
            <Sprout className="w-5 h-5" />
          </div>
          <span className="text-lg font-bold text-stone-900 font-['Outfit',sans-serif]">AgriAI</span>
          <span className="bg-emerald-100 text-emerald-800 text-[9px] font-bold px-1.5 py-0.5 rounded uppercase">Smart AI</span>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            to="/recommendation"
            className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold flex items-center gap-1"
          >
            <Sparkles className="w-3 h-3" />
            <span>AI</span>
          </Link>
          <button
            onClick={() => setIsMobileOpen(true)}
            className="p-2 rounded-lg text-stone-700 hover:bg-stone-100"
            aria-label="Open Sidebar"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer Backdrop & Overlay */}
      {isMobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div 
            className="fixed inset-0 bg-stone-900/40 backdrop-blur-xs transition-opacity animate-in fade-in"
            onClick={() => setIsMobileOpen(false)}
          />
          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white z-10 shadow-2xl animate-in slide-in-from-left">
            <div className="absolute top-3 right-3 z-20">
              <button
                onClick={() => setIsMobileOpen(false)}
                className="p-1.5 rounded-lg bg-stone-100 text-stone-600 hover:bg-stone-200"
                aria-label="Close sidebar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};
