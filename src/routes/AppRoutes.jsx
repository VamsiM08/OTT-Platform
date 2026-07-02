import React from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import ProtectedRoute from './ProtectedRoute';
import AdminRoute from './AdminRoute';

// Page Imports
import Home from '../pages/Home';
import Login from '../pages/Login';
import Register from '../pages/Register';
import ForgotPassword from '../pages/ForgotPassword';
import Movies from '../pages/Movies';
import TVShows from '../pages/TVShows';
import Originals from '../pages/Originals';
import Trending from '../pages/Trending';
import Search from '../pages/Search';
import MovieDetails from '../pages/MovieDetails';
import Watch from '../pages/Watch';
import Dashboard from '../pages/Dashboard';
import Subscription from '../pages/Subscription';
import Settings from '../pages/Settings';
import MyList from '../pages/MyList';
import AdminDashboard from '../pages/AdminDashboard';
import NotFound from '../pages/NotFound';

export const AppRoutes = () => {
  return (
    <Routes>
      {/* PUBLIC AUTHENTICATION SCREENS (No MainLayout wrapper) */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* FULL SCREEN CUSTOM VIDEO PLAYER */}
      <Route 
        path="/watch/:id" 
        element={
          <ProtectedRoute>
            <Watch />
          </ProtectedRoute>
        } 
      />

      {/* PUBLIC BROWSE VIEWS (MainLayout wrapped) */}
      <Route path="/" element={<MainLayout><Home /></MainLayout>} />
      <Route path="/movies" element={<MainLayout><Movies /></MainLayout>} />
      <Route path="/tv-shows" element={<MainLayout><TVShows /></MainLayout>} />
      <Route path="/originals" element={<MainLayout><Originals /></MainLayout>} />
      <Route path="/trending" element={<MainLayout><Trending /></MainLayout>} />
      <Route path="/search" element={<MainLayout><Search /></MainLayout>} />
      
      {/* DETAILS VIEWERS (MainLayout wrapped, works for both movies and series) */}
      <Route path="/movie/:id" element={<MainLayout><MovieDetails /></MainLayout>} />
      <Route path="/tv/:id" element={<MainLayout><MovieDetails /></MainLayout>} />

      {/* PROTECTED USER DASHBOARDS & SETTINGS (MainLayout wrapped) */}
      <Route 
        path="/my-list" 
        element={
          <ProtectedRoute>
            <MainLayout><MyList /></MainLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <MainLayout><Dashboard /></MainLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/subscription" 
        element={
          <ProtectedRoute>
            <MainLayout><Subscription /></MainLayout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/settings" 
        element={
          <ProtectedRoute>
            <MainLayout><Settings /></MainLayout>
          </ProtectedRoute>
        } 
      />

      {/* SECURED ADMIN CONFIG PANEL (MainLayout wrapped) */}
      <Route 
        path="/admin" 
        element={
          <AdminRoute>
            <MainLayout><AdminDashboard /></MainLayout>
          </AdminRoute>
        } 
      />

      {/* 404 NOT FOUND SYSTEM ROUTE */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
