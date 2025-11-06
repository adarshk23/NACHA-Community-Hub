
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Settings, Shield, Cloud } from 'lucide-react';
import useAuth from '../hooks/useAuth';

const Header: React.FC = () => {
  const { user } = useAuth();
  return (
    <header className="sticky top-0 bg-gray-900/80 backdrop-blur-md z-10 border-b border-gray-700">
      <div className="max-w-lg mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-xl font-bold text-orange-600">NACHA Hub</h1>
        <Link to="/settings">
          <img
            src={user?.avatarUrl}
            alt="User Avatar"
            className="w-9 h-9 rounded-full object-cover border-2 border-orange-500"
          />
        </Link>
      </div>
    </header>
  );
};

const BottomNav: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();
  
  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/deployment', icon: Cloud, label: 'Deploy' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ];

  if (user?.role === 'admin') {
    navItems.splice(2, 0, { path: '/admin', icon: Shield, label: 'Admin' });
  }

  const isActive = (path: string) => location.pathname === path;

  return (
    <footer className="sticky bottom-0 bg-gray-900 border-t border-gray-700 z-10">
      <nav className="max-w-lg mx-auto px-4 py-2 flex justify-around items-center">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
              isActive(item.path)
                ? 'text-orange-600'
                : 'text-gray-400 hover:text-orange-500'
            }`}
          >
            <item.icon className="w-6 h-6" />
            <span className="text-xs font-medium">{item.label}</span>
          </Link>
        ))}
      </nav>
    </footer>
  );
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex flex-col h-screen max-w-lg mx-auto bg-gray-900">
      <Header />
      <main className="flex-grow overflow-y-auto pb-16">{children}</main>
      <BottomNav />
    </div>
  );
};

export default Layout;