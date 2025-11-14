import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { ReactNode } from 'react';

interface User {
  voter_id: string;
  name: string;
  mobile_number?: string;
  verified?: boolean;
  has_voted?: boolean;
  vote_hash?: string;
  isAdmin?: boolean;
  role?: string;
}

interface Admin {
  id: number;
  name: string;
  role: string;
  username: string;
}

interface AuthContextType {
  user: User | null;
  admin: Admin | null;
  isLoggedIn: boolean;
  isAdmin: boolean;
  login: (userData: User) => void;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
  checkAuthStatus: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [admin, setAdmin] = useState<Admin | null>(null);
  const navigate = useNavigate();

  const isLoggedIn = user !== null || admin !== null;
  const isAdmin = admin !== null;

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = () => {
    // Restore from local storage only (no backend yet)
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      setUser(userData);
    }

    const storedAdmin = localStorage.getItem('admin_user');
    if (storedAdmin) {
      setAdmin(JSON.parse(storedAdmin));
    }
  };

  const login = (userData: User) => {
    if (userData.isAdmin) {
      // Admin login
      const adminData: Admin = {
        id: 1,
        name: userData.name,
        role: userData.role || 'admin',
        username: userData.voter_id
      };
      setAdmin(adminData);
      setUser(null);
      localStorage.setItem('admin_user', JSON.stringify(adminData));
      localStorage.removeItem('user');
    } else {
      // User login
      setUser(userData);
      setAdmin(null);
      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.removeItem('admin_user');
    }
  };

  const logout = () => {
    setUser(null);
    setAdmin(null);
    localStorage.removeItem('user');
    localStorage.removeItem('admin_user');
    navigate('/', { replace: true });
  };

  const updateUser = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  const value: AuthContextType = {
    user,
    admin,
    isLoggedIn,
    isAdmin,
    login,
    logout,
    updateUser,
    checkAuthStatus
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
