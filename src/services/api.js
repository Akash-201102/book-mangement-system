import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getBooks = async () => api.get('/books');
export const createBook = async (data) => api.post('/books', data);
export const updateBook = async (id, data) => api.put(`/books/${id}`, data);
export const deleteBook = async (id) => api.delete(`/books/${id}`);
