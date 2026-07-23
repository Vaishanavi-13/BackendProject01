import { createContext, useState, useContext } from 'react';
import api from '@/api/axiosInstance';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const login = async (data) => {
    try {
      const response = await api.post('/users/login', data);
      const accessToken = response?.data?.data?.accessToken;
      if (accessToken) {
        localStorage.setItem('accessToken', accessToken);
      }

      const loggedInUser = response?.data?.data?.user ?? null;
      setUser(loggedInUser);
      toast.success(response.data.message);
      return response.data;
    } catch (error) {
      setUser(null);
      toast.error(error.response?.data?.message || 'Login failed');
      throw error;
    }
  };

  const register = async (data) => {
    try {
      const response = await api.post('/users/register', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success(response.data.message);
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
      throw error;
    }
  };

  const logout = async () => {
    try {
      await api.post('/users/logout');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Logout failed');
    } finally {
      localStorage.removeItem('accessToken');
      setUser(null);
      setLoading(false);
      toast.success('Logged out successfully');
    }
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, isAuthenticated: Boolean(user), login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
