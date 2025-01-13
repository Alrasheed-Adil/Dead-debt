import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const PrivateRoute = () => {
  const token = localStorage.getItem('token'); // Check if JWT token exists

  if (!token) {
    // If there's no token, redirect to the login page
    return <Navigate to="/login" />;
  }

  // If the token exists, render the child routes (Dashboard, etc.)
  return <Outlet />;
};

export default PrivateRoute;
