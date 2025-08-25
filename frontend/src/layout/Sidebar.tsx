import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { menuItems, logoutMenuItem, MenuItem } from './menuItems';

interface SidebarProps {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
  isSidebarCollapsed: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ isSidebarOpen, toggleSidebar, isSidebarCollapsed }) => {
  const location = useLocation();
  return (
    <aside className={`flex flex-col justify-between bg-white text-gray-800 p-4 fixed top-16 left-0 h-[calc(100vh-4rem)] overflow-y-auto transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md_lg:translate-x-0 transition-transform duration-300 ease-in-out z-20 ${isSidebarCollapsed ? 'w-16' : 'w-64'}`}>
      <nav>
        <ul>
          {menuItems.map((item: MenuItem, index: number) => (
            <li key={index} className="mb-2">
              <Link
                to={item.path}
                className={`flex items-center ${isSidebarCollapsed ? 'py-3 justify-center' : 'py-2 px-4'} rounded-lg ${location.pathname === item.path ? 'bg-primary-blue text-white' : 'hover:bg-gray-100 text-gray-800'}`}
                onClick={toggleSidebar}
              >
                <span className={`${isSidebarCollapsed ? '' : 'mr-3'}`}>{item.icon}</span>
                {!isSidebarCollapsed && <span>{item.name}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-auto">
        <Link
          to={logoutMenuItem.path}
          className={`flex items-center ${isSidebarCollapsed ? 'py-3 justify-center' : 'py-2 px-4'} rounded-lg ${location.pathname === logoutMenuItem.path ? 'bg-primary-blue text-white' : 'hover:bg-gray-100 text-gray-800'}`}
          onClick={toggleSidebar}
        >
          <span className={`${isSidebarCollapsed ? '' : 'mr-3'}`}>{logoutMenuItem.icon}</span>
          {!isSidebarCollapsed && <span>{logoutMenuItem.name}</span>}
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;