import React, { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const toggleSidebarCollapsed = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Top Bar (if any, currently removed) */}
      <Header toggleSidebar={toggleSidebar} toggleSidebarCollapsed={toggleSidebarCollapsed} isSidebarCollapsed={isSidebarCollapsed} />
      <div className="flex flex-1 pt-16">
        <Sidebar isSidebarOpen={isSidebarOpen} toggleSidebar={toggleSidebar} isSidebarCollapsed={isSidebarCollapsed} />
        <main className={`flex-1 p-0 bg-gray-100 transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-0'} ${isSidebarCollapsed ? 'md_lg:ml-20' : 'md_lg:ml-64'}`}>
          {children}
        </main>
      </div>
      {/* {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-30 lg:hidden"
          onClick={toggleSidebar}
        ></div>
      )} */}
    </div>
  );
};

export default Layout;