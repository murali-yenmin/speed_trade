import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ReactComponent as NotificationIcon } from '../assets/svg/NotificationIcon.svg';
import { ReactComponent as Logo } from '../assets/svg/Logo.svg';
import { ReactComponent as LogoIcon } from '../assets/svg/LogoIcon.svg';

interface HeaderProps {
  toggleSidebar: () => void;
  toggleSidebarCollapsed: () => void;
  isSidebarCollapsed: boolean;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar, toggleSidebarCollapsed, isSidebarCollapsed }) => {
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const userName = "John Doe"; 

  const toggleProfileDropdown = () => {
    setIsProfileDropdownOpen((prev) => !prev);
  };

  const handleLogout = () => {
    console.log('Logging out...');
    navigate('/login');
    setIsProfileDropdownOpen(false);
  };

  return (
    <header className="bg-white text-gray-800 p-4 fixed top-0 w-full z-10 h-16 flex items-center">
      <div className="flex justify-between items-center w-full px-4 ">
        {/* Hamburger Icon for small screens */}
        <div className="flex items-center gap-0">
          <div className={`${isSidebarCollapsed ? 'w-16' : 'w-60'}`}>
            {isSidebarCollapsed ? <LogoIcon className="h-8" /> : <Logo className="h-8" />}
          </div>
          <button
            onClick={() => {
              if (window.innerWidth >= 980) {
                toggleSidebarCollapsed();
              } else {
                toggleSidebar();
              }
            }}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-gray-300"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
        <nav className="flex items-center space-x-4">
          {/* Notification Icon */}
          <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-gray-300">
            <NotificationIcon className="h-6 w-6" />
          </button>

          {/* Profile Info with Welcome Text and Dropdown */}
          <div className="relative">
            <button
              onClick={toggleProfileDropdown}
              className="flex items-center space-x-2 p-1 rounded-full hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-gray-300"
              id="user-menu-button"
              aria-expanded="false"
              aria-haspopup="true"
            >
              <span className="sr-only">Open user menu</span>
              {/* Profile Initials */}
              <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
                {getInitials(userName)}
              </div>
              
              {/* Welcome Text and Username */}
              <div className="flex flex-col items-start hidden lg:flex">
                <span className="text-gray-500 text-xs">Welcome</span>
                <span className="text-gray-800 text-sm font-bold">{userName}</span>
              </div>

              {/* Chevron Icon */}
              <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {isProfileDropdownOpen && (
              <div
                className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white ring-1 ring-black ring-opacity-5 focus:outline-none"
                role="menu"
                aria-orientation="vertical"
                aria-labelledby="user-menu-button"
                tabIndex={-1}
              >
                <Link
                  to="/profile"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  role="menuitem"
                  tabIndex={-1}
                  id="user-menu-item-0"
                  onClick={() => setIsProfileDropdownOpen(false)}
                >
                  Your Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  role="menuitem"
                  tabIndex={-1}
                  id="user-menu-item-2"
                >
                  Sign out
                </button>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
};

// Function to get initials from a name (moved outside for reusability if needed elsewhere)
const getInitials = (name: string) => {
  const parts = name.split(' ');
  if (parts.length === 1) {
    return parts[0].charAt(0).toUpperCase();
  } else if (parts.length > 1) {
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  }
  return '';
};

export default Header;