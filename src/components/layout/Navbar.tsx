import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useUser } from '../../context/UserContext';
import { 
  Sprout, 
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
  HelpCircle
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, switchRole, isLoggedIn, logout } = useUser();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'My Farms', path: '/farms', icon: Tractor },
    { name: 'New Recommendation', path: '/recommendation', icon: Sparkles, highlight: true },
    { name: 'Fertilizers', path: '/fertilizers', icon: FlaskConical },
    { name: 'History', path: '/history', icon: History },
  ];

  // Role specific extra links
  const expertLink = { name: 'Expert Reviews', path: '/expert/reviews', icon: ShieldCheck };
  const adminLink = { name: 'Admin', path: '/admin', icon: Settings };

  return (
    <header id="main-navbar" className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-xs group-hover:bg-emerald-700 transition-colors">
              <Sprout className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-extrabold text-stone-900 tracking-tight font-['Outfit',sans-serif]">AgriAI</span>
                <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">Smart AI</span>
              </div>
              <p className="text-[11px] text-stone-500 font-medium">Smart Fertilizer Recommendation</p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                    active
                      ? 'bg-emerald-50 text-emerald-800'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100/70'
                  } ${link.highlight ? 'text-emerald-700 font-bold' : ''}`}
                >
                  {link.icon && <link.icon className="w-3.5 h-3.5" />}
                  <span>{link.name}</span>
                </Link>
              );
            })}

            {/* Role Links */}
            <Link
              to={expertLink.path}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                isActive(expertLink.path)
                  ? 'bg-emerald-50 text-emerald-800'
                  : 'text-stone-500 hover:text-stone-900 hover:bg-stone-100/70'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
              <span>Reviews</span>
            </Link>

            <Link
              to={adminLink.path}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                isActive(adminLink.path)
                  ? 'bg-stone-200 text-stone-900'
                  : 'text-stone-500 hover:text-stone-900 hover:bg-stone-100/70'
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Admin</span>
            </Link>
          </nav>

          {/* Right Action Bar */}
          <div className="hidden md:flex items-center gap-3">
            {/* Quick Role Switcher Pill */}
            <div className="relative">
              <button
                onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-xs font-semibold text-stone-700 transition-colors border border-stone-200"
                title="Switch preview persona (Farmer, Expert, Admin)"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span>Role: <strong>{user.userType}</strong></span>
                <ChevronDown className="w-3 h-3 text-stone-400" />
              </button>

              {isRoleDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-stone-200 py-1.5 z-50 text-xs">
                  <div className="px-3 py-1 font-semibold text-stone-400 text-[10px] uppercase">Switch User Persona</div>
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

            {/* Profile Avatar / Login */}
            {isLoggedIn ? (
              <div className="flex items-center gap-2">
                <Link
                  to="/profile"
                  className="flex items-center gap-2 p-1.5 pr-3 rounded-xl hover:bg-stone-100 transition-colors border border-transparent hover:border-stone-200"
                >
                  <img
                    src={user.avatarUrl || 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=100&auto=format&fit=crop&q=80'}
                    alt={user.name}
                    className="w-8 h-8 rounded-lg object-cover border border-emerald-200"
                  />
                  <div className="text-left">
                    <p className="text-xs font-bold text-stone-900 truncate max-w-[90px]">{user.name.split(' ')[0]}</p>
                    <p className="text-[10px] text-stone-500">{user.userType}</p>
                  </div>
                </Link>

                <Link
                  to="/recommendation"
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-all flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Get Recommendation</span>
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="px-3.5 py-2 rounded-xl text-xs font-bold text-stone-700 hover:bg-stone-100">
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              to="/recommendation"
              className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold flex items-center gap-1"
            >
              <Sparkles className="w-3 h-3" />
              <span>AI</span>
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl text-stone-700 hover:bg-stone-100"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-white px-4 pt-3 pb-6 space-y-3 shadow-xl animate-in slide-in-from-top-2">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-stone-100">
            <button
              onClick={() => { switchRole('Farmer'); setIsMobileMenuOpen(false); }}
              className={`p-2 rounded-lg text-xs font-bold border text-center ${user.userType === 'Farmer' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-stone-50 text-stone-700 border-stone-200'}`}
            >
              🌾 Farmer
            </button>
            <button
              onClick={() => { switchRole('Agricultural Expert'); setIsMobileMenuOpen(false); }}
              className={`p-2 rounded-lg text-xs font-bold border text-center ${user.userType === 'Agricultural Expert' ? 'bg-blue-600 text-white border-blue-600' : 'bg-stone-50 text-stone-700 border-stone-200'}`}
            >
              🔬 Agronomist
            </button>
          </div>

          <div className="space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold ${
                  isActive(link.path)
                    ? 'bg-emerald-50 text-emerald-800'
                    : 'text-stone-700 hover:bg-stone-50'
                }`}
              >
                {link.icon && <link.icon className="w-4 h-4 text-stone-500" />}
                <span>{link.name}</span>
              </Link>
            ))}

            <Link
              to="/expert/reviews"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-stone-700 hover:bg-stone-50"
            >
              <ShieldCheck className="w-4 h-4 text-blue-600" />
              <span>Expert Reviews</span>
            </Link>

            <Link
              to="/admin"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-stone-700 hover:bg-stone-50"
            >
              <Settings className="w-4 h-4 text-stone-600" />
              <span>Admin Management</span>
            </Link>

            <Link
              to="/profile"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-stone-700 hover:bg-stone-50"
            >
              <User className="w-4 h-4 text-stone-500" />
              <span>My Profile ({user.name})</span>
            </Link>
          </div>

          <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
            <Link
              to="/recommendation"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full py-3 rounded-xl bg-emerald-600 text-white text-center text-sm font-bold shadow-xs flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Start New Recommendation</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
