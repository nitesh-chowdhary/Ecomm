import axios, { AxiosInstance } from 'axios';

export const api: AxiosInstance = axios.create({
  baseURL: 'https://dummyjson.com/',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});
