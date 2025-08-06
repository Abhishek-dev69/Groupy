import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import HomePage from '../../pages/HomePage';
import LoginPage from '../../pages/LoginPage';
import GroupListPage from '../../pages/GroupListPage';
import GroupDetailPage from '../../pages/GroupDetailPage';
import DiscoverPage from '../../pages/DiscoverPage';
import ActivityPage from '../../pages/ActivityPage';
import ProfilePage from '../../pages/ProfilePage';
import PrivateRoute from './PrivateRoute';
import Layout from '../layout/Layout';

const AppRouter: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={
        isAuthenticated ? <Navigate to="/groups" replace /> : <Navigate to="/login" replace />
      } />
      <Route path="/" element={<PrivateRoute><Layout /></PrivateRoute>}>
        <Route path="groups" element={<GroupListPage />} />
        <Route path="groups/:id" element={<GroupDetailPage />} />
        <Route path="discover" element={<DiscoverPage />} />
        <Route path="activity" element={<ActivityPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRouter;