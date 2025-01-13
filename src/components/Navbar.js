import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const isLoggedIn = localStorage.getItem('token');  // Check if user is logged in

  return (
    <nav className="bg-blue-500 p-4 text-white">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-semibold">الدين منصة</Link>
        <div className="space-x-4">
          {isLoggedIn ? (
            <>
              <Link to="/" className="hover:text-gray-300">الصفحة الرئيسية</Link>
              <button onClick={handleLogout} className="hover:text-gray-300">
                تسجيل الخروج
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-gray-300">تسجيل الدخول</Link>
              <Link to="/register" className="hover:text-gray-300">إنشاء حساب</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
