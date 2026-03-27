import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { User, UserRole } from './types';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import WorkorderDashboard from './pages/WorkorderDashboard';
import UserDashboard from './pages/UserDashboard';
import Layout from './components/Layout';

// Mock Auth Context
export const AuthContext = React.createContext<{
  user: User | null;
  login: (username: string, pass: string) => boolean;
  logout: () => void;
}>({
  user: null,
  login: () => false,
  logout: () => {},
});

export default function App() {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('bqos_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = (username: string, pass: string) => {
    // Default user
    if (username === 'user1' && pass === 'pass1') {
      const newUser: User = {
        userCode: 'U001',
        username: 'User 1',
        role: 'USER',
        location: 'KERALA',
      };
      setUser(newUser);
      localStorage.setItem('bqos_user', JSON.stringify(newUser));
      return true;
    }
    // Admin user
    if (username === 'admin' && pass === 'admin123') {
      const newUser: User = {
        userCode: 'A001',
        username: 'Admin',
        role: 'ADMIN',
        location: 'HEAD OFFICE',
      };
      setUser(newUser);
      localStorage.setItem('bqos_user', JSON.stringify(newUser));
      return true;
    }
    // Workorder user
    if (username === 'workorder' && pass === 'wo123') {
      const newUser: User = {
        userCode: 'W001',
        username: 'Workorder Manager',
        role: 'WORKORDER',
        location: 'KERALA',
      };
      setUser(newUser);
      localStorage.setItem('bqos_user', JSON.stringify(newUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('bqos_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      <Router>
        <Routes>
          <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
          <Route
            path="/*"
            element={
              user ? (
                <Layout>
                  <Routes>
                    <Route
                      path="/"
                      element={
                        user.role === 'ADMIN' ? (
                          <AdminDashboard />
                        ) : user.role === 'WORKORDER' ? (
                          <WorkorderDashboard />
                        ) : (
                          <UserDashboard />
                        )
                      }
                    />
                    <Route path="/admin" element={<AdminDashboard />} />
                    <Route path="/workorder" element={<WorkorderDashboard />} />
                    <Route path="/user" element={<UserDashboard />} />
                    <Route path="*" element={<Navigate to="/" />} />
                  </Routes>
                </Layout>
              ) : (
                <Navigate to="/login" />
              )
            }
          />
        </Routes>
      </Router>
    </AuthContext.Provider>
  );
}
