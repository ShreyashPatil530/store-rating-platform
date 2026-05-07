import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { useAuthStore } from './store/authStore';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { DashboardLayout } from './layouts/DashboardLayout';
import { Dashboard } from './pages/Dashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { UserManagement } from './pages/UserManagement';
import { StoreListing } from './pages/StoreListing';
import { OwnerDashboard } from './pages/OwnerDashboard';
import { StoreManagement } from './pages/StoreManagement';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { Profile } from './pages/Profile';

const ProtectedRoute: React.FC<{ children: React.ReactNode; roles?: string[] }> = ({ 
  children, 
  roles 
}) => {
  const { user, token } = useAuthStore();

  if (!token) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user?.role || '')) return <Navigate to="/dashboard" replace />;

  return <DashboardLayout>{children}</DashboardLayout>;
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Toaster position="top-right" richColors />
      <Routes>
        {/* Public Routes */}
        <Route path="/user/login" element={<LoginPage />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        
        {/* Redirect generic login */}
        <Route path="/login" element={<Navigate to="/user/login" replace />} />

        {/* Protected Routes */}
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        
        {/* Admin Routes */}
        <Route path="/admin/dashboard" element={
          <ProtectedRoute roles={['ADMIN']}><AdminDashboard /></ProtectedRoute>
        } />
        <Route path="/admin/users" element={
          <ProtectedRoute roles={['ADMIN']}><UserManagement /></ProtectedRoute>
        } />
        <Route path="/admin/stores" element={
          <ProtectedRoute roles={['ADMIN']}><StoreManagement /></ProtectedRoute>
        } />

        {/* User Routes */}
        <Route path="/stores" element={
          <ProtectedRoute roles={['ADMIN', 'USER']}><StoreListing /></ProtectedRoute>
        } />

        {/* Owner Routes */}
        <Route path="/owner/dashboard" element={
          <ProtectedRoute roles={['STORE_OWNER']}><OwnerDashboard /></ProtectedRoute>
        } />

        {/* Profile Route */}
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

        {/* Default Route */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
