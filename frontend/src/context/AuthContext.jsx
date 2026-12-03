import { createContext, useState, useEffect, useContext } from 'react';
import api from '@/api/axiosInstance';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const restoreSession = async () => {
      const token = localStorage.getItem('accessToken');
      if (!token) {
        if (isMounted) setLoading(false);
        return;
      }

      try {
        const response = await api.get('/users/current-user');
        const currentUser = response?.data?.data?.user ?? null;
        if (isMounted) {
          setUser(currentUser);
        }
      } catch {
        localStorage.removeItem('accessToken');
        if (isMounted) {
          setUser(null);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    restoreSession();

    return () => {
      isMounted = false;
    };
  }, []);

  const login = async (data) => {
    try {
      const response = await api.post('/users/login', data);
      const accessToken = response?.data?.data?.accessToken;
      if (accessToken) {
        localStorage.setItem('accessToken', accessToken);
      }

      const loggedInUser = response?.data?.data?.user ?? null;
      setUser(loggedInUser);
      toast.success(response.data.message || 'Logged in successfully');
      return response.data;
    } catch (error) {
      setUser(null);
      toast.error(error.response?.data?.message || error.message || 'Login failed');
      throw error;
    }
  };

  const register = async (data) => {
    try {
      const response = await api.post('/users/register', data);
      toast.success(response.data.message || 'Registered successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || 'Registration failed');
      throw error;
    }
  };

  const logout = async () => {
    try {
      await api.post('/users/logout');
    } catch (error) {
      // Clear local session even if server logout fails
      console.warn('Logout request error:', error?.message);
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
