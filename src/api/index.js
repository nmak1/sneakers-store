import axios from 'axios';

const API_BASE = 'https://ra16-diploma-1.onrender.com/api';

export const api = {
  getTopSales: () => axios.get(`${API_BASE}/top-sales`),
  
  getCategories: () => axios.get(`${API_BASE}/categories`),
  
  getItems: (params = {}) => {
    const queryParams = new URLSearchParams();
    if (params.categoryId) queryParams.append('categoryId', params.categoryId);
    if (params.offset) queryParams.append('offset', params.offset);
    if (params.q) queryParams.append('q', params.q);
    const url = `${API_BASE}/items${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
    return axios.get(url);
  },
  
  getItem: (id) => axios.get(`${API_BASE}/items/${id}`),
  
  postOrder: (data) => axios.post(`${API_BASE}/order`, data),
};