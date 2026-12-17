import axiosInstance from './axiosInstance';

export const loginUser = async (credentials) => {
  const response = await axiosInstance.post('/auth/login', credentials);
  return response.data;
};

export const registerUser = async (payload) => {
  const response = await axiosInstance.post('/auth/register', payload);
  return response.data;
};
