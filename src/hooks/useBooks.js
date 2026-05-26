import { useCallback, useEffect, useMemo, useState } from 'react';
import * as api from '../services/api.js';

const STORAGE_KEY = 'bookshelf-snapshot';

const initialToast = { visible: false, message: '', type: 'success' };

const DEFAULT_BOOKS = [
  { id: 1, title: 'The Midnight Library', author: 'Matt Haig', genre: 'Fiction', year: 2020 },
  { id: 2, title: 'Atomic Habits', author: 'James Clear', genre: 'Self Help', year: 2018 },
  { id: 3, title: 'Project Hail Mary', author: 'Andy Weir', genre: 'Science Fiction', year: 2021 },
];

export function useBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filterGenre, setFilterGenre] = useState('All');
  const [selectedBook, setSelectedBook] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);
  const [isUpdating, setUpdating] = useState(false);
  const [toast, setToast] = useState(initialToast);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ visible: true, message, type });
  }, []);

  useEffect(() => {
    const restore = async () => {
      try {
        const response = await api.getBooks();
        setBooks(response.data);
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(response.data));
        setError('');
      } catch (err) {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved) {
          setBooks(JSON.parse(saved));
          showToast('Loaded saved data from local storage.', 'warning');
          setError('');
        } else {
          setBooks(DEFAULT_BOOKS);
          showToast('API unavailable — using offline sample data.', 'warning');
          setError('');
        }
      } finally {
        setLoading(false);
      }
    };
    restore();
  }, [showToast]);

  useEffect(() => {
    if (!toast.visible) return;
    const timer = window.setTimeout(() => setToast(initialToast), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const refreshBooks = useCallback(async () => {
    try {
      const response = await api.getBooks();
      setBooks(response.data);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(response.data));
      setError('');
    } catch (err) {
      if (books.length > 0) {
        showToast('Unable to refresh data from API. Using cached data.', 'warning');
      } else {
        setError('Unable to refresh data from API.');
      }
    }
  }, [books.length, showToast]);

  const openAddModal = useCallback(() => {
    setSelectedBook(null);
    setModalOpen(true);
  }, []);

  const openEditModal = useCallback((book) => {
    setSelectedBook(book);
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setSelectedBook(null);
    setModalOpen(false);
  }, []);

  const createBook = useCallback(
    async (data) => {
      setUpdating(true);
      try {
        await api.createBook(data);
        await refreshBooks();
        showToast('Book added successfully.');
        closeModal();
      } catch (err) {
        const offlineBook = { ...data, id: Date.now() };
        const nextBooks = [...books, offlineBook];
        setBooks(nextBooks);
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextBooks));
        showToast('Book added locally. API unavailable.', 'warning');
        closeModal();
      } finally {
        setUpdating(false);
      }
    },
    [books, closeModal, refreshBooks, showToast]
  );

  const updateBook = useCallback(
    async (id, data) => {
      setUpdating(true);
      try {
        await api.updateBook(id, data);
        await refreshBooks();
        showToast('Book updated successfully.');
        closeModal();
      } catch (err) {
        const nextBooks = books.map((b) => (b.id === id ? { ...data, id } : b));
        setBooks(nextBooks);
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextBooks));
        showToast('Book updated locally. API unavailable.', 'warning');
        closeModal();
      } finally {
        setUpdating(false);
      }
    },
    [books, closeModal, refreshBooks, showToast]
  );

  const removeBook = useCallback(
    async (id) => {
      const confirmed = window.confirm('Are you sure you want to remove this book?');
      if (!confirmed) return;
      setUpdating(true);
      try {
        await api.deleteBook(id);
        await refreshBooks();
        showToast('Book removed successfully.');
      } catch (err) {
        const nextBooks = books.filter((b) => b.id !== id);
        setBooks(nextBooks);
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextBooks));
        showToast('Book removed locally. API unavailable.', 'warning');
      } finally {
        setUpdating(false);
      }
    },
    [books, refreshBooks, showToast]
  );

  const pinBook = useCallback(
    async (id) => {
      setUpdating(true);
      try {
        const existing = books.find((b) => b.id === id);
        if (!existing) throw new Error('Book not found');
        const updated = { ...existing, pinned: !existing.pinned };
        await api.updateBook(id, updated);
        await refreshBooks();
        showToast(updated.pinned ? 'Book pinned.' : 'Book unpinned.');
      } catch (err) {
        const nextBooks = books.map((b) => {
          if (b.id === id) {
            return { ...b, pinned: !b.pinned };
          }
          return b;
        });
        setBooks(nextBooks);
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextBooks));
        showToast('Pin state updated locally. API unavailable.', 'warning');
      } finally {
        setUpdating(false);
      }
    },
    [books, refreshBooks, showToast]
  );

  const handleSearchChange = useCallback((value) => setSearch(value), []);
  const handleGenreChange = useCallback((value) => setFilterGenre(value), []);

  return {
    books,
    loading,
    error,
    search,
    filterGenre,
    toast,
    isUpdating,
    selectedBook,
    isModalOpen,
    handleSearchChange,
    handleGenreChange,
    openAddModal,
    openEditModal,
    closeModal,
    createBook,
    updateBook,
    removeBook,
    pinBook,
  };
}
