import { createContext, useContext } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const accessToken = localStorage.getItem('accessToken') || null;
  const refreshToken=  localStorage.getItem('refreshToken') || null;

const navigate=useNavigate();

  const logout = () => {
    console.log("logout Triggers")
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    navigate("/")
  };

  const value = {
    accessToken,
    refreshToken,
    logout,
    isAuthenticated: !!accessToken,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

