import React from 'react';
import Login from '../pages/auth/Login';
import ForgotPassword from '../pages/auth/ForgotPassword';
import ResetPassword from '../pages/auth/ResetPassword';

import Dashboard from '../pages/Dashboard';
import Profile from '../pages/Profile';
import Settings from '../pages/Settings';
import Users from '../pages/Users';
 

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
  { path: '/profile', component: Profile, roles: ['admin', 'user'] },
  { path: '/settings', component: Settings, roles: ['admin', 'user'] }, // Added Settings route
  { path: '/users', component: Users, roles: ['admin', 'user'] }, // Added Users route
  // { path: '/admin', component: AdminPage, roles: ['admin'] }, // Changed to component reference
  // { path: '/profile', component: UserProfilePage, roles: ['user'] }, // Changed to component reference
];