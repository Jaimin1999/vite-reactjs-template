import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import * as z from 'zod';
import {FormInput} from '../FormComponents/FormInput';
import { Button } from '@/components';
import api from '../lib/axios';
import { cn } from '@/lib/utils';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const Login = () => {
  const navigate = useNavigate();
  

  const {reset,...methods} = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const loginMutation = useMutation({
    mutationFn: async (data) => {
      const response = await api.post('/login', data);
      return response.data;
    },
    onSuccess: (data) => {
      if (data.success && data.accessToken && data.refreshToken) {
        localStorage.setItem('accessToken',data.accessToken)
        localStorage.setItem('refreshToken',data.refreshToken)
        navigate('/dashboard');
      } else {
        methods.setError('root', {
          message: 'No token received',
        });
      }
    },
    onError: (error) => {
      methods.setError('root', {
        message: error.response?.data?.message || error.message || 'Login failed',
      });
    },
  });

  const onSubmit = (data) => {
    loginMutation.mutate(data);
  };


  const fillTheForm=()=>{
   reset({
      email:"test@test.com",
      password:"123456"
    })
  }


  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-6 rounded-lg border border-border bg-card p-8 shadow-lg">
        <h1 className="text-2xl font-bold text-foreground">Login</h1>
        <Button onClick={fillTheForm}>Fill the Form</Button>
        <FormProvider {...methods}>
          <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-4">
            <FormInput
              name="email"
              label="Email"
              type="email"
              placeholder="Enter your email"
            />
            <FormInput
              name="password"
              label="Password"
              type="password"
              placeholder="Enter your password"
            />
            {methods.formState.errors.root && (
              <div className="text-sm text-destructive">
                {methods.formState.errors.root.message}
              </div>
            )}
            <Button
              type="submit"
              disabled={loginMutation.isPending}
              className={cn('w-full')}
            >
              {loginMutation.isPending ? 'Logging in...' : 'Login'}
            </Button>
          </form>
        </FormProvider>
      </div>
    </div>
  );
};