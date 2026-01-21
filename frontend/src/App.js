import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import {
  UNSAFE_DataRouterContext,
  UNSAFE_DataRouterStateContext,
} from "react-router";
import "./App.css";

// Import pages
import Dashboard from "./pages/Dashboard";
import Draft from "./pages/Draft";
import Published from "./pages/Published";
import Expired from "./pages/Expired";
import Template from "./pages/Template";
import CodeSequence from "./pages/CodeSequence";
import Archived from "./pages/Archived";
import AuditTrail from "./pages/AuditTrail";
import User from "./pages/User";
import Role from "./pages/Role";
import Permission from "./pages/Permission";
import RolePermission from "./pages/RolePermission";
import UserRole from "./pages/UserRole";

// Configure future flags for React Router v7 compatibility
UNSAFE_DataRouterContext.displayName = "DataRouter";
UNSAFE_DataRouterStateContext.displayName = "DataRouterState";

// Add future flags to prepare for React Router v7
window.__reactRouterFutures = {
  v7_startTransition: true,
  v7_relativeSplatPath: true,
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Only Dashboard routes */}
        <Route path="/" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/draft" element={<Draft />} />
        <Route path="/published" element={<Published />} />
        <Route path="/expired" element={<Expired />} />
        <Route path="/template" element={<Template />} />
        <Route path="/code-sequence" element={<CodeSequence />} />
        <Route path="/archived" element={<Archived />} />
        <Route path="/audit-trail" element={<AuditTrail />} />
        <Route path="/users" element={<User />} />
        <Route path="/roles" element={<Role />} />
        <Route path="/permissions" element={<Permission />} />
        <Route path="/role-permissions" element={<RolePermission />} />
        <Route path="/user-roles" element={<UserRole />} />
      </Routes>
    </Router>
  );
}

export default App;
