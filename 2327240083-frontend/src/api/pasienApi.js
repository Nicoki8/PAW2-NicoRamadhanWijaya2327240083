import axiosInstance from './axiosInstance';

export const getAllPasien = async ({ golonganDarah = '', sort = '' } = {}) => {
  const params = {};
  if (golonganDarah) params.golonganDarah = golonganDarah;
  if (sort) params.sort = sort;

  const response = await axiosInstance.get('/pasien', { params });
  return response.data;
};

export const getPasienById = async (id) => {
  const response = await axiosInstance.get(`/pasien/${id}`);
  return response.data;
};

export const createPasien = async (payload) => {
  const response = await axiosInstance.post('/pasien', payload);
  return response.data;
};

export const updatePasien = async (id, payload) => {
  const response = await axiosInstance.put(`/pasien/${id}`, payload);
  return response.data;
};

export const deletePasien = async (id) => {
  const response = await axiosInstance.delete(`/pasien/${id}`);
  return response.data;
};
