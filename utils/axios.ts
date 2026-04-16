import axios from 'axios';
 
const axiosInstance = axios.create({
  baseURL: 'https://69e03d8729c070e6597b45fb.mockapi.io',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});
 
export default axiosInstance;
