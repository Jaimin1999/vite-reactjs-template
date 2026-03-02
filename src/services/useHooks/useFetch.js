import  axiosInstance  from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";

export const fetchData = async (endpoint) => {
  const { data } = await axiosInstance.get(endpoint);
  return data;
};

// Generic hook
export const useFetch = (queryKey, endpoint, options) => {
  return useQuery({
    queryKey,
    queryFn: () => fetchData(endpoint),
    ...options,
  });
};