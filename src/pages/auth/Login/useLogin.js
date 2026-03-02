import * as z from 'zod';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { usePost } from '@/services';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export const useLogin = () => {
  const navigate = useNavigate();

  const { reset,setError, ...methods } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const loginMutation = usePost('/login', {
    onSuccess: (data) => {
      if (data.success && data.accessToken && data.refreshToken) {
        localStorage.setItem('accessToken', data.accessToken);
        localStorage.setItem('refreshToken', data.refreshToken);
        navigate('/dashboard');
      } else {
        setError('root', { message: 'No token received' });
      }
    },
    onError: (error) => {
      setError('root', {
        message: error.response?.data?.message || error.message || 'Login failed',
      });
    },
  });

  const { mutate , isPending }=loginMutation;

  const onSubmit = (data) => mutate(data);

  const fillForm = () => reset({ email: 'test@test.com', password: '123456' });

  return {
    methods,
    onSubmit,
    fillForm,
    isPending,
  };
};