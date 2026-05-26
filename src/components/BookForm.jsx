import { useEffect, useState } from 'react';
import { genres } from '../utils/constants.js';

const initialState = {
  title: '',
  author: '',
  genre: 'Fiction',
  year: '',
};

function BookForm({ initialData, onSubmit, onCancel, loading }) {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setForm({ ...initialData, year: initialData.year.toString() });
      setErrors({});
    } else {
      setForm(initialState);
      setErrors({});
    }
  }, [initialData]);

  const handleChange = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.title.trim()) nextErrors.title = 'Title is required.';
    if (!form.author.trim()) nextErrors.author = 'Author is required.';
    if (!form.genre.trim()) nextErrors.genre = 'Genre is required.';
    if (!form.year.trim()) nextErrors.year = 'Publication year is required.';
    else if (!/^[0-9]{4}$/.test(form.year)) nextErrors.year = 'Enter a valid 4-digit year.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;
    const payload = { ...form, year: Number(form.year) };
    if (initialData) {
      onSubmit(initialData.id, payload);
    } else {
      onSubmit(payload);
    }
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit} noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm text-slate-100">
          Title
          <input
            value={form.title}
            onChange={(e) => handleChange('title', e.target.value)}
            className="w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none transition focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20"
            placeholder="Enter book title"
          />
          {errors.title && <p className="text-xs text-amber-400">{errors.title}</p>}
        </label>
        <label className="space-y-2 text-sm text-slate-100">
          Author
          <input
            value={form.author}
            onChange={(e) => handleChange('author', e.target.value)}
            className="w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none transition focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20"
            placeholder="Enter author name"
          />
          {errors.author && <p className="text-xs text-amber-400">{errors.author}</p>}
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm text-slate-100">
          Genre
          <select
            value={form.genre}
            onChange={(e) => handleChange('genre', e.target.value)}
            className="w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none transition focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20"
          >
            {genres.filter((genre) => genre !== 'All').map((genre) => (
              <option key={genre} value={genre}>{genre}</option>
            ))}
          </select>
          {errors.genre && <p className="text-xs text-amber-400">{errors.genre}</p>}
        </label>
        <label className="space-y-2 text-sm text-slate-100">
          Publication year
          <input
            type="text"
            value={form.year}
            onChange={(e) => handleChange('year', e.target.value)}
            className="w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none transition focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20"
            placeholder="2024"
          />
          {errors.year && <p className="text-xs text-amber-400">{errors.year}</p>}
        </label>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-3xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-900"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center rounded-3xl bg-gradient-to-r from-teal-400 via-violet-500 to-amber-400 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-500/20 transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {loading ? 'Saving...' : initialData ? 'Update book' : 'Create book'}
        </button>
      </div>
    </form>
  );
}

export default BookForm;
