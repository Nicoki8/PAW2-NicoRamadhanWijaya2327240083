import axiosInstance from './axiosInstance';

export const getAllPoli = async () => {
  const response = await axiosInstance.get('/poli');
  return response.data;
};

export const createPoli = async (payload) => {
  const response = await axiosInstance.post('/poli', payload);
  return response.data;
};

export const deletePoli = async (id) => {
  const response = await axiosInstance.delete(`/poli/${id}`);
  return response.data;
};
