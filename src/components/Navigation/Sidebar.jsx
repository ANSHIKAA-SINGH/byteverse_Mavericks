import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, AlertCircle, PhoneCall, MessageSquare, Settings, User, LogOut, Shield, X, ShieldCheck } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();
  const { user, logout } = useContext(AuthContext);

  // Fallback data if user is not yet loaded in context (for prototyping)
  const displayUser = user || { name: 'Guest User', role: 'Student', college: 'Welcome to SecureShe' };

  const menuItems = [
    { name: 'Home', icon: Home, path: '/dashboard' },
    { name: 'Quick SOS', icon: AlertCircle, path: '/sos', accent: true },
    { name: 'Emergency Helpline', icon: PhoneCall, path: '/helpline' },
    { name: 'Community', icon: MessageSquare, path: '/forum' },
  ];

  const bottomItems = [
    { name: 'Profile', icon: User, path: '/profile' },
    { name: 'Settings', icon: Settings, path: '/settings' },
  ];

  const NavItem = ({ item }) => {
    const Icon = item.icon;
    const isActive = location.pathname === item.path;
    return (
      <Link
        to={item.path}
        onClick={() => { if (window.innerWidth < 768) onClose(); }}
        className={`group flex items-center gap-3 px-4 py-2.5 rounded-xl text-[13px] font-medium transition-all duration-300 ${
          item.accent && !isActive ? 'text-danger hover:bg-red-50' :
          isActive ? 'gradient-primary text-white shadow-md shadow-primary/20' :
          'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
        }`}
      >
        <Icon size={18} className={isActive ? 'text-white' : item.accent ? 'text-danger' : 'text-gray-400 group-hover:text-gray-600'} />
        {item.name}
      </Link>
    );
  };

  return (
    <>
      {isOpen && <div className="fixed inset-0 z-40 bg-gray-900/40 backdrop-blur-sm md:hidden" onClick={onClose} />}

      <aside className={`fixed inset-y-0 left-0 z-50 w-[260px] bg-white border-r border-gray-100 flex flex-col transform transition-transform duration-300 ease-out md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between h-16 lg:h-20 px-5 border-b border-gray-50">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center shadow-sm shadow-primary/20">
              <Shield className="text-white" size={16} />
            </div>
            <span className="text-lg font-bold text-gray-900">Secure<span className="text-gradient">She</span></span>
          </Link>
          <button onClick={onClose} className="md:hidden p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100">
            <X size={18} />
          </button>
        </div>

        <div className="flex items-center gap-3 px-5 py-5">
          <div className="w-10 h-10 rounded-full gradient-primary text-white flex items-center justify-center font-bold text-sm shadow-md shadow-primary/20">
            {displayUser.name.charAt(0)}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-gray-900 truncate">{displayUser.name}</p>
            <p className="text-xs text-gray-400 truncate">{displayUser.role ? `${displayUser.role} • ` : ''}{displayUser.college}</p>
          </div>
        </div>

        <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
          <p className="px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-gray-300">Main Menu</p>
          {menuItems.map((item) => <NavItem key={item.name} item={item} />)}
          <div className="my-4 border-t border-gray-50" />
          <p className="px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-gray-300">Account</p>
          {bottomItems.map((item) => <NavItem key={item.name} item={item} />)}
          {displayUser.role === 'Admin' && (
            <>
              <div className="my-3 border-t border-gray-50" />
              <p className="px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-gray-300">Admin</p>
              <NavItem item={{ name: 'Admin Panel', icon: ShieldCheck, path: '/admin' }} />
            </>
          )}
        </nav>

        <div className="p-3 border-t border-gray-50">
          <button onClick={logout} className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-[13px] font-medium text-gray-400 hover:text-danger hover:bg-red-50 transition-all duration-300">
            <LogOut size={18} />
            Log out
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
