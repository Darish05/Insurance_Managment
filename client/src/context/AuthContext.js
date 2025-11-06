import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Initialize default users in localStorage
const initializeDefaultUsers = () => {
  const existingUsers = localStorage.getItem('users');
  if (!existingUsers) {
    const defaultUsers = [
      {
        id: '1',
        name: 'darish',
        email: 'darish@example.com',
        password: 'darish123',
        phone: '1234567890',
        dateOfBirth: '1990-01-01',
        address: {
          street: '',
          city: '',
          state: '',
          zipCode: ''
        }
      }
    ];
    localStorage.setItem('users', JSON.stringify(defaultUsers));
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check if user is logged in on mount
  useEffect(() => {
    initializeDefaultUsers();
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    
    if (token && savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  // Register user
  const register = async (userData) => {
    try {
      setError(null);
      
      // Simulate async operation
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Get existing users
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      
      // Check if email already exists
      const existingUser = users.find(u => u.email === userData.email);
      if (existingUser) {
        const message = 'Email already registered';
        setError(message);
        return { success: false, error: message };
      }
      
      // Create new user
      const newUser = {
        id: Date.now().toString(),
        name: userData.name,
        email: userData.email,
        password: userData.password,
        phone: userData.phone,
        dateOfBirth: userData.dateOfBirth,
        address: userData.address
      };
      
      // Save user
      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));
      
      // Create token and save user session
      const token = btoa(newUser.email + ':' + Date.now());
      const userWithoutPassword = { ...newUser };
      delete userWithoutPassword.password;
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
      setUser(userWithoutPassword);
      
      return { success: true };
    } catch (err) {
      const message = 'Registration failed';
      setError(message);
      return { success: false, error: message };
    }
  };

  // Login user
  const login = async (credentials) => {
    try {
      setError(null);
      
      // Simulate async operation
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Get existing users
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      
      // Find user by email and password
      const foundUser = users.find(
        u => u.email === credentials.email && u.password === credentials.password
      );
      
      if (!foundUser) {
        const message = 'Invalid email or password';
        setError(message);
        return { success: false, error: message };
      }
      
      // Create token and save user session
      const token = btoa(foundUser.email + ':' + Date.now());
      const userWithoutPassword = { ...foundUser };
      delete userWithoutPassword.password;
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
      setUser(userWithoutPassword);
      
      return { success: true };
    } catch (err) {
      const message = 'Login failed';
      setError(message);
      return { success: false, error: message };
    }
  };

  // Logout user
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  // Update user profile
  const updateUser = (updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  const value = {
    user,
    loading,
    error,
    register,
    login,
    logout,
    updateUser,
    isAuthenticated: !!user
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
