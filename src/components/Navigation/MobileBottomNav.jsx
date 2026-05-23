import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, PhoneCall, MessageSquare, AlertCircle, User } from 'lucide-react';

const MobileBottomNav = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Home', icon: Home, path: '/dashboard' },
    { name: 'Helpline', icon: PhoneCall, path: '/helpline' },
    { name: 'SOS', icon: AlertCircle, path: '/sos', accent: true },
    { name: 'Forum', icon: MessageSquare, path: '/forum' },
    { name: 'Profile', icon: User, path: '/profile' },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-gray-100 z-40 safe-area-pb">
      <div className="flex justify-around items-center h-16 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className="flex flex-col items-center justify-center flex-1 py-1"
            >
              {item.accent ? (
                <div className={`w-11 h-11 -mt-5 rounded-full flex items-center justify-center shadow-lg ${
                  isActive ? 'gradient-primary shadow-primary/30' : 'bg-danger shadow-danger/30'
                }`}>
                  <Icon className="text-white" size={20} />
                </div>
              ) : (
                <Icon size={20} className={`transition-colors duration-300 ${isActive ? 'text-primary' : 'text-gray-400'}`} />
              )}
              <span className={`text-[10px] mt-1 font-medium transition-colors duration-300 ${item.accent ? 'mt-1.5' : ''} ${isActive ? 'text-primary' : 'text-gray-400'}`}>
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default MobileBottomNav;
