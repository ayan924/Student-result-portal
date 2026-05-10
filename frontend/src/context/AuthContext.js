import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null); // 'student' | 'admin'
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    const userRole = localStorage.getItem('role');
    if (token && userData) {
      setUser(JSON.parse(userData));
      setRole(userRole);
    }
    setLoading(false);
  }, []);

  const loginStudent = (token, studentData) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(studentData));
    localStorage.setItem('role', 'student');
    setUser(studentData);
    setRole('student');
  };

  const loginAdmin = (token, adminData) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(adminData));
    localStorage.setItem('role', 'admin');
    setUser(adminData);
    setRole('admin');
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
    setRole(null);
  };

  return (
    <AuthContext.Provider value={{ user, role, loading, loginStudent, loginAdmin, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
