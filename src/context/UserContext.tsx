import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile } from '../types';

interface UserContextType {
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  switchRole: (role: 'Farmer' | 'Agricultural Expert' | 'Admin') => void;
  isLoggedIn: boolean;
  login: (email: string, role?: 'Farmer' | 'Agricultural Expert' | 'Admin') => void;
  logout: () => void;
}

const DEFAULT_USER: UserProfile = {
  id: 'usr-101',
  name: 'Devraj Patel',
  email: 'devraj.farmer@agriai.org',
  phone: '+1 (555) 382-9102',
  location: 'Central Valley Agricultural District',
  language: 'English',
  userType: 'Farmer',
  farmCount: 3,
  avatarUrl: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=150&auto=format&fit=crop&q=80'
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('agri_user');
    return saved ? JSON.parse(saved) : DEFAULT_USER;
  });

  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('agri_logged_in') !== 'false';
  });

  useEffect(() => {
    localStorage.setItem('agri_user', JSON.stringify(user));
  }, [user]);

  const switchRole = (role: 'Farmer' | 'Agricultural Expert' | 'Admin') => {
    if (role === 'Agricultural Expert') {
      setUser(prev => ({
        ...prev,
        name: 'Dr. Sarah Jenkins, Ph.D.',
        email: 's.jenkins@agronomy-council.org',
        userType: 'Agricultural Expert',
        location: 'National Agronomic Institute'
      }));
    } else if (role === 'Admin') {
      setUser(prev => ({
        ...prev,
        name: 'Admin System Lead',
        email: 'admin@agriai.org',
        userType: 'Admin',
        location: 'Global Platform Ops'
      }));
    } else {
      setUser(prev => ({
        ...prev,
        name: 'Devraj Patel',
        email: 'devraj.farmer@agriai.org',
        userType: 'Farmer',
        location: 'Central Valley Agricultural District'
      }));
    }
  };

  const login = (email: string, role: 'Farmer' | 'Agricultural Expert' | 'Admin' = 'Farmer') => {
    setIsLoggedIn(true);
    localStorage.setItem('agri_logged_in', 'true');
    switchRole(role);
  };

  const logout = () => {
    setIsLoggedIn(false);
    localStorage.setItem('agri_logged_in', 'false');
  };

  return (
    <UserContext.Provider value={{ user, setUser, switchRole, isLoggedIn, login, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUser must be used within UserProvider');
  return ctx;
};
