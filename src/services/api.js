import axios from 'axios';

// Configure o endereço IP do seu computador aqui
// Para encontrar seu IP local:
// - Windows: ipconfig
// - Mac/Linux: ifconfig ou ip addr
// Substitua 'localhost' pelo seu IP se for testar em dispositivo físico
const API_URL = 'http://192.168.1.242:3000';

const api = axios.create({
  baseURL: API_URL,
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para debug (opcional)
api.interceptors.request.use(
  (config) => {
    console.log('📡 Request:', config.method.toUpperCase(), config.url);
    return config;
  },
  (error) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    console.log('✅ Response:', response.status, response.config.url);
    return response;
  },
  (error) => {
    console.error('❌ Response Error:', error.message);
    return Promise.reject(error);
  }
);

export default api;
