import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { publicRoutes, privateRoutes } from './routes';
import ProtectedRoute from './ProtectedRoute';
import Layout from '../layout/Layout'; // Import the Layout component

const AppRoutes: React.FC = () => {
  // This is a placeholder for authentication status and user roles.
  // In a real application, you would get this from your authentication context or Redux store.
  const isAuthenticated = true; // Example: Replace with actual auth check
  const userRole = 'admin'; // Example: Replace with actual user role

  return (
    <Routes>
      {/* Public Routes */}
      {publicRoutes.map((route, index) => (
        <Route key={index} path={route.path} element={<route.component />} />
      ))}

      {/* Private Routes wrapped with Layout */}
      {privateRoutes.map((route, index) => (
        <Route
          key={index}
          path={route.path}
          element={
            <ProtectedRoute
              isAuthenticated={isAuthenticated}
              allowedRoles={route.roles}
              userRole={userRole}
            >
              <Layout> {/* Wrap private routes with Layout */}
                <route.component />
              </Layout>
            </ProtectedRoute>
          }
        />
      ))}

      {/* Redirect to login if no match */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

export default AppRoutes;