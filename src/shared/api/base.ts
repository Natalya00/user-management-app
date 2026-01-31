import axios from 'axios';

export const BASE_URL = 'https://697cda27889a1aecfeb3c957.mockapi.io/api'; 

export const apiInstance = axios.create({
  baseURL: BASE_URL,
});