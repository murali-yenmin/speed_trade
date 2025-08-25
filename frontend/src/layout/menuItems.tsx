import React from 'react';
import { ReactComponent as GridIconSvg } from '../assets/svg/GridIcon.svg';
import { ReactComponent as ListIconSvg } from '../assets/svg/ListIcon.svg';
import { ReactComponent as RefreshIconSvg } from '../assets/svg/RefreshIcon.svg';
import { ReactComponent as UsersGroupIconSvg } from '../assets/svg/UsersGroupIcon.svg';
import { ReactComponent as GearIconSvg } from '../assets/svg/GearIcon.svg';
import { ReactComponent as LogoutIconSvg } from '../assets/svg/LogoutIcon.svg';

export interface MenuItem {
  name: string;
  path: string;
  icon?: React.ReactNode;
}

const GridIcon = () => <GridIconSvg className="h-6 w-6" />;
const ListIcon = () => <ListIconSvg className="h-6 w-6" />;
const RefreshIcon = () => <RefreshIconSvg className="h-6 w-6" />;
const UsersGroupIcon = () => <UsersGroupIconSvg className="h-6 w-6" />;
const GearIcon = () => <GearIconSvg className="h-6 w-6" />;
const LogoutIcon = () => <LogoutIconSvg className="h-6 w-6" />;

export const menuItems: MenuItem[] = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: <GridIcon />
  },
  {
    name: "Orders",
    path: "/orders",
    icon: <ListIcon />
  },
  {
    name: "Transactions",
    path: "/transactions",
    icon: <RefreshIcon />
  },
  {
    name: "Customers",
    path: "/customers",
    icon: <UsersGroupIcon />
  },
  {
    name: "Settings",
    path: "/settings",
    icon: <GearIcon />
  }
];

export const logoutMenuItem: MenuItem = {
  name: "Logout",
  path: "/logout",
  icon: <LogoutIcon />
};