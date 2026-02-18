import { useEffect } from 'react';
import { useAuth } from '../contexts/AuthProvider';
import { Button } from '@/components';
import { useQuery } from '@tanstack/react-query';
import api from '../lib/axios';
import { useNavigate } from 'react-router-dom';

export const Dashboard = () => {
  const navigate=useNavigate();
  const { logout, accessToken } = useAuth();

  const { data, isLoading, error,isError } = useQuery({
    queryKey: ['users'],
    queryFn: async () => {
      const response = await api.get('/users', {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      return response.data;
    },
    enabled: !!accessToken, // Only fetch when we have a token
    retry: false, // prevent retry loop
   
   
  });


  useEffect(() => {
    if (isError && error?.response?.status === 401) {
      logout();
      navigate("/login");
    }
  }, [isError, error]);

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-foreground">This is Dashboard</h1>
          <Button onClick={logout} variant="destructive">
            Logout
          </Button>
        </div>

        <div className="mt-8">
          <h2 className="text-2xl font-semibold text-foreground mb-4">Users List</h2>
          
          {isLoading && (
            <p className="text-muted-foreground">Loading users...</p>
          )}

          {error && (
            <div className="rounded-md border border-destructive bg-destructive/10 p-4">
              <p className="text-sm text-destructive">
                {error.response?.data?.message || error.message || 'Failed to fetch users'}
              </p>
            </div>
          )}

          {data?.success && data?.users && (
            <div className="rounded-lg border border-border bg-card shadow-sm">
              <div className="divide-y divide-border">
                {data.users.map((user) => (
                  <div
                    key={user.id}
                    className="p-4 hover:bg-accent/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold">
                        {user.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{user.name}</p>
                        <p className="text-sm text-muted-foreground">ID: {user.id}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data?.success && data?.users?.length === 0 && (
            <p className="text-muted-foreground">No users found.</p>
          )}
        </div>
      </div>
    </div>
  );
};