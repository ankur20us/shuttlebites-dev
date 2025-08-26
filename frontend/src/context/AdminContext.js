import React, { createContext, useContext, useState } from 'react';

const AdminContext = createContext();

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};

export const AdminProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminUser, setAdminUser] = useState(null);

  // Mock admin credentials
  const mockAdmin = {
    username: "admin",
    password: "admin123",
    name: "Cafe Admin",
    email: "admin@shuttlebites.com"
  };

  const login = (username, password) => {
    if (username === mockAdmin.username && password === mockAdmin.password) {
      setIsAuthenticated(true);
      setAdminUser({
        name: mockAdmin.name,
        email: mockAdmin.email,
        username: mockAdmin.username
      });
      return { success: true };
    }
    return { success: false, error: "Invalid credentials" };
  };

  const logout = () => {
    setIsAuthenticated(false);
    setAdminUser(null);
  };

  const value = {
    isAuthenticated,
    adminUser,
    login,
    logout
  };

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
};