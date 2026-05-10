import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' }
});

// Attach JWT token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
}, (error) => Promise.reject(error));

// Handle 401 globally
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.clear();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const studentRegister = (data) => API.post('/auth/student/register', data);
export const studentLogin = (data) => API.post('/auth/student/login', data);
export const adminLogin = (data) => API.post('/auth/admin/login', data);

// Student APIs
export const getProfile = () => API.get('/students/profile');
export const updateProfile = (data) => API.put('/students/profile', data);

// Result APIs
export const getMyResults = () => API.get('/results/my');
export const getResultBySemester = (sem) => API.get(`/results/my/${sem}`);

// Admin APIs
export const getDashboardStats = () => API.get('/admin/dashboard');
export const getAllStudents = () => API.get('/students/all');
export const addStudent = (data) => API.post('/students/add', data);
export const deleteStudent = (id) => API.delete(`/students/${id}`);
export const getAllResults = (params) => API.get('/results/all', { params });
export const addResult = (data) => API.post('/results/add', data);
export const uploadCSV = (formData) => API.post('/results/upload-csv', formData, {
  headers: { 'Content-Type': 'multipart/form-data' }
});
export const deleteResult = (id) => API.delete(`/results/${id}`);
export const togglePublish = (id) => API.put(`/results/${id}/publish`);
export const getTopper = (semester) => API.get(`/admin/topper/${semester}`);

export default API;
