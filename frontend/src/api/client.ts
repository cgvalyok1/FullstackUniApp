import axios from 'axios';

// Базовый адрес backend API. Можно переопределить переменной окружения
// REACT_APP_API_URL (см. файл .env).
export const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api/v1';

export const ADMIN_AUTH = { username: 'student', password: 'dvfu' };

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default apiClient;
