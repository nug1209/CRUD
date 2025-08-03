import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

export interface Item {
  id?: number;
  title: string;
  description: string;
}

export const getItems = async () => {
  const response = await axios.get(`${API_URL}/items`);
  return response.data;
};

export const getItem = async (id: number) => {
  const response = await axios.get(`${API_URL}/items/${id}`);
  return response.data;
};

export const createItem = async (item: Item) => {
  const response = await axios.post(`${API_URL}/items`, item);
  return response.data;
};

export const updateItem = async (item: Item) => {
  const response = await axios.put(`${API_URL}/items/${item.id}`, item);
  return response.data;
};

export const deleteItem = async (id: number) => {
  await axios.delete(`${API_URL}/items/${id}`);
};
