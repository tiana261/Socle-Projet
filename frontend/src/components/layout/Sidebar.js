import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = ({ isAuthenticated, userRole }) => {
  const location = useLocation();
  
  // Only show sidebar on authenticated routes
  if (!isAuthenticated) {
    return null;
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h3>Navigation</h3>
      </div>
      <nav className="sidebar-nav">
        <ul>
          <li className={location.pathname === '/dashboard' ? 'active' : ''}>
            <Link to="/dashboard">
              <i className="icon dashboard-icon"></i>
              Dashboard
            </Link>
          </li>
          <li className={location.pathname.includes('/documents') ? 'active' : ''}>
            <Link to="/documents">
              <i className="icon document-icon"></i>
              Documents
            </Link>
          </li>
          <li className={location.pathname.includes('/tags') ? 'active' : ''}>
            <Link to="/tags">
              <i className="icon tag-icon"></i>
              Tags
            </Link>
          </li>
          {userRole === 'superuser' && (
            <li className={location.pathname.includes('/users') ? 'active' : ''}>
              <Link to="/users">
                <i className="icon users-icon"></i>
                Users
              </Link>
            </li>
          )}
          <li className={location.pathname === '/profile' ? 'active' : ''}>
            <Link to="/profile">
              <i className="icon profile-icon"></i>
              My Profile
            </Link>
          </li>
          <li className={location.pathname.includes('/sharepoint') ? 'active' : ''}>
            <Link to="/sharepoint">
              <i className="icon cloud-icon"></i>
              SharePoint
            </Link>
          </li>
        </ul>
      </nav>
      <div className="sidebar-footer">
        <p>EDMS v1.0</p>
      </div>
    </aside>
  );
};

export default Sidebar;
