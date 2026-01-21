import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import Sidebar from './Sidebar';
import './MainLayout.css';

const MainLayout = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
      
      // In a real app, you would decode the JWT token or make an API call
      // to get the user role. For now, we'll just check localStorage
      const storedUserRole = localStorage.getItem('userRole');
      setUserRole(storedUserRole || 'user');
    } else {
      setIsAuthenticated(false);
      setUserRole(null);
    }
  }, []);

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole(null);
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    navigate('/login');
  };

  return (
    <div className="layout">
      <Header isAuthenticated={isAuthenticated} onLogout={handleLogout} />
      <div className="content-container">
        {isAuthenticated && <Sidebar isAuthenticated={isAuthenticated} userRole={userRole} />}
        <main className={`main-content ${isAuthenticated ? 'with-sidebar' : ''}`}>
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default MainLayout;
