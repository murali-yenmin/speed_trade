import React from 'react';
import { ReactComponent as DashboardIconSvg } from '../assets/svg/DashboardIcon.svg';
import { ReactComponent as ProfileIconSvg } from '../assets/svg/ProfileIcon.svg';
import { ReactComponent as SettingsIconSvg } from '../assets/svg/SettingsIcon.svg';
import { ReactComponent as UsersIconSvg } from '../assets/svg/UsersIcon.svg';

export interface MenuItem {
  name: string;
  path: string;
  icon?: React.ReactNode;
}

const DashboardIcon = () => <DashboardIconSvg className="h-5 w-5" />;
const ProfileIcon = () => <ProfileIconSvg className="h-5 w-5" />;
const SettingsIcon = () => <SettingsIconSvg className="h-5 w-5" />;
const UsersIcon = () => <UsersIconSvg className="h-5 w-5" />;

export const menuItems: MenuItem[] = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: <DashboardIcon />
  },
  {
    name: "Profile",
    path: "/profile",
    icon: <ProfileIcon />
  },
  {
    name: "Settings",
    path: "/settings",
    icon: <SettingsIcon />
  },
  {
    name: "Users",
    path: "/users",
    icon: <UsersIcon />
  },
];