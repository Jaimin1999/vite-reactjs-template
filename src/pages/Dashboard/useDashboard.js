import { useEffect } from 'react';
import { useAuth } from '../../contexts/AuthProvider';
import { useNavigate } from 'react-router-dom';
import { useFetch } from '@/services';

export const useDashboard = () => {
  const navigate = useNavigate();
  const { logout, accessToken } = useAuth();





  const getUsers = useFetch(
    ['users'],
    '/users',
    {
      enabled: !!accessToken,
      retry: false,
    }
  );

  const { data, isLoading, error, isError }=getUsers;

  useEffect(() => {
    if (isError && error?.response?.status === 401) {
      logout();
      navigate('/login');
    }
  }, [isError, error]);

  return {
    users: data?.users ?? [],
    isLoading,
    error,
    hasUsers: data?.success && data?.users?.length > 0,
    isEmpty: data?.success && data?.users?.length === 0,    
    logout,
  };
};