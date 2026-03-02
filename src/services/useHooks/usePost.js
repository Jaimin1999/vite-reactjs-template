import { useMutation } from '@tanstack/react-query';
import axiosInstance from '@/lib/axios';

export const postData = async (endpoint, payload) => {
  const { data } = await axiosInstance.post(endpoint, payload);
  return data;
};

export const usePost = (endpoint, options) => {
  return useMutation({
    mutationFn: (payload) => postData(endpoint, payload),
    ...options,
  });
};