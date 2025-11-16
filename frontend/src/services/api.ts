import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getSummary = async (meetingId: string) => {
  const response = await api.post(`/ai/summarize/${meetingId}`);
  return response.data.summary;
};

export const getActionItems = async (meetingId: string) => {
  const response = await api.post(`/ai/extract-actions/${meetingId}`);
  return response.data.actionItems;
};

export default api;
