import React from 'react';
import { Link } from 'react-router-dom';
import { menuItems, MenuItem } from './menuItems';

interface SidebarProps {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isSidebarOpen, toggleSidebar }) => {
  return (
    <aside className={`w-64 bg-[#1A2A80] text-white p-4 fixed top-16 left-0 h-[calc(100vh-4rem)] overflow-y-auto transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md_lg:translate-x-0 transition-transform duration-300 ease-in-out z-20`}>
      <nav>
        <ul>
          {menuItems.map((item: MenuItem, index: number) => (
            <li key={index} className="mb-2">
              <Link to={item.path} className="flex items-center py-2 px-4 rounded hover:bg-gray-700" onClick={toggleSidebar}>
                <span className="mr-3">{item.icon}</span>
                <span>{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;