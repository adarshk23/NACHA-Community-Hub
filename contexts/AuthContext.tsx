
import React, { createContext, useState, useEffect } from 'react';
import type { User } from '../types';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (role: 'user' | 'admin') => void;
  signup: (details: { name: string; email: string; }) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

const mockUser: User = {
  id: 'u3',
  name: 'Anjali Verma',
  email: 'anjali@example.com',
  avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026706d',
  role: 'user',
};

const mockAdmin: User = {
    id: 'a1',
    name: 'Admin User',
    email: 'admin@nacha.com',
    avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026707d',
    role: 'admin',
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate checking for a logged-in user in local storage
    try {
      const storedUser = localStorage.getItem('nacha-user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
        console.error("Failed to parse user from localStorage", error);
        localStorage.removeItem('nacha-user');
    }
    setLoading(false);
  }, []);

  const login = (role: 'user' | 'admin') => {
    const userToLogin = role === 'admin' ? mockAdmin : mockUser;
    localStorage.setItem('nacha-user', JSON.stringify(userToLogin));
    setUser(userToLogin);
  };

  const signup = (details: { name: string; email: string; }) => {
    const newUser: User = {
        id: `u${Date.now()}`,
        name: details.name,
        email: details.email,
        avatarUrl: `https://i.pravatar.cc/150?u=${details.email}`,
        role: 'user',
    };
    localStorage.setItem('nacha-user', JSON.stringify(newUser));
    setUser(newUser);
  };

  const logout = () => {
    localStorage.removeItem('nacha-user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
