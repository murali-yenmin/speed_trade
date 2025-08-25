import React from 'react';
import Login from '../pages/auth/Login';
import ForgotPassword from '../pages/auth/ForgotPassword';
import ResetPassword from '../pages/auth/ResetPassword';

import Dashboard from '../pages/Dashboard';
import Orders from '../pages/Orders';
import Transactions from '../pages/Transactions';
import Customers from '../pages/Customers';
import Profile from '../pages/Profile';
import Settings from '../pages/Settings';
import Users from '../pages/Users';
import Logout from '../pages/Logout';
 

interface RouteConfig {
  path: string;
  component: React.ComponentType; // Changed to React.ComponentType
  roles?: string[]; // Roles allowed to access this route
}

export const publicRoutes: RouteConfig[] = [
  { path: '/login', component: Login },
  { path: '/forgot-password', component: ForgotPassword },
  { path: '/reset-password/:token', component: ResetPassword },
  { path: '/reset-password', component: ResetPassword },
  
  // { path: '/', component: HomePage }, // Changed to component reference
];

export const privateRoutes: RouteConfig[] = [
  { path: '/dashboard', component: Dashboard, roles: ['admin', 'user'] },
  { path: '/orders', component: Orders, roles: ['admin', 'user'] },
  { path: '/transactions', component: Transactions, roles: ['admin', 'user'] },
  { path: '/customers', component: Customers, roles: ['admin', 'user'] },
  { path: '/profile', component: Profile, roles: ['admin', 'user'] },
  { path: '/settings', component: Settings, roles: ['admin', 'user'] },
  { path: '/users', component: Users, roles: ['admin', 'user'] },
  { path: '/logout', component: Logout, roles: ['admin', 'user'] },
];