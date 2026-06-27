import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, Settings, Bell, User, Menu, X } from 'lucide-react';

interface SidebarItemProps {
  to: string;
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ to, icon, label, active }) => (
  <Link
    to={to}
    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
      active ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
    }`}
  >
    {icon}
    <span>{label}</span>
  </Link>
);

const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);

  return (
    <div className='flex h-screen bg-gray-900 text-white overflow-hidden'>
      {/* Sidebar */}
      <aside
        className={`${
          isSidebarOpen ? 'w-64' : 'w-20'
        } bg-gray-800 border-r border-gray-700 transition-all duration-300 ease-in-out flex flex-col`}
      >
        <div className='p-6 flex items-center justify-between'>
          {isSidebarOpen && <span className='text-xl font-bold text-blue-500'>SentinelAI</span>}
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className='p-1 hover:bg-gray-700 rounded'>
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className='flex-1 px-4 space-y-2 mt-4'>
          <SidebarItem
            to='/'
            icon={<LayoutDashboard size={20} />}
            label={isSidebarOpen ? 'Dashboard' : ''}
            active={location.pathname === '/'}
          />
          <SidebarItem
            to='/users'
            icon={<Users size={20} />}
            label={isSidebarOpen ? 'Users' : ''}
            active={location.pathname === '/users'}
          />
          <SidebarItem
            to='/settings'
            icon={<Settings size={20} />}
            label={isSidebarOpen ? 'Settings' : ''}
            active={location.pathname === '/settings'}
          />
        </nav>
      </aside>

      {/* Main Content */}
      <div className='flex-1 flex flex-col overflow-hidden'>
        {/* Top Nav */}
        <header className='h-16 bg-gray-800 border-b border-gray-700 flex items-center justify-between px-8'>
          <h2 className='text-lg font-semibold'>
            {location.pathname === '/' ? 'Dashboard' : location.pathname.substring(1).toUpperCase()}
          </h2>
          <div className='flex items-center space-x-6'>
            <button className='text-gray-400 hover:text-white relative'>
              <Bell size={20} />
              <span className='absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full'></span>
            </button>
            <div className='flex items-center space-x-3'>
              <div className='w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center'>
                <User size={18} />
              </div>
              {isSidebarOpen && <span className='text-sm font-medium'>Admin User</span>}
            </div>
          </div>
        </header>

        <main className='flex-1 overflow-y-auto p-8 bg-gray-900'>
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
