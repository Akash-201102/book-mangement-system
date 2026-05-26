import { useMemo, useState } from 'react';
import { FiPlus, FiFilter, FiArrowUp, FiBookOpen } from 'react-icons/fi';
import { useBooks } from '../hooks/useBooks.js';
import SearchBar from '../components/SearchBar.jsx';
import GenreFilter from '../components/GenreFilter.jsx';
import BookCard from '../components/BookCard.jsx';
import BookForm from '../components/BookForm.jsx';
import Loader from '../components/Loader.jsx';
import EmptyState from '../components/EmptyState.jsx';
import Modal from '../components/Modal.jsx';
import Toast from '../components/Toast.jsx';
import { genres } from '../utils/constants.js';

function Home({ premium = false, onRequestUpgrade = () => {} }) {
  const {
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
  } = useBooks();

  const [showStats, setShowStats] = useState(true);

  const visibleBooks = useMemo(() => {
    return books.filter((book) => {
      const query = search.trim().toLowerCase();
      const titleMatch = book.title.toLowerCase().includes(query);
      const authorMatch = book.author.toLowerCase().includes(query);
      const genreMatch = filterGenre === 'All' || book.genre === filterGenre;
      return (titleMatch || authorMatch) && genreMatch;
    });
  }, [books, search, filterGenre]);

  const stats = useMemo(() => {
    const total = books.length;
    const genresCount = genres.reduce((acc, genre) => {
      acc[genre] = books.filter((book) => book.genre === genre).length;
      return acc;
    }, {});
    const latest = [...books].sort((a, b) => b.year - a.year).slice(0, 3);
    return { total, genresCount, latest };
  }, [books]);

  const downloadFile = (content, filename, type = 'application/json') => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const exportJSON = () => {
    downloadFile(JSON.stringify(books, null, 2), 'bookshelf-export.json', 'application/json');
  };

  const exportCSV = () => {
    if (!books || books.length === 0) return downloadFile('', 'bookshelf-export.csv', 'text/csv');
    const headers = Object.keys(books[0]);
    const rows = books.map((b) => headers.map((h) => `"${(b[h] ?? '').toString().replace(/"/g, '""')}"`).join(','));
    const csv = `${headers.join(',')}\n${rows.join('\n')}`;
    downloadFile(csv, 'bookshelf-export.csv', 'text/csv');
  };

  return (
    <section className="space-y-8">
      <div className="overflow-hidden rounded-[2rem] border border-slate-800/60 bg-slate-950/90 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
        <div className="grid gap-8 xl:grid-cols-[1.5fr_0.9fr] xl:items-center">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.24em] text-violet-300">Bookshelf dashboard</p>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-[1.75rem] bg-gradient-to-br from-teal-400/20 via-slate-950/80 to-violet-500/10 p-5 shadow-xl shadow-teal-500/10">
                <p className="text-sm uppercase tracking-[0.24em] text-teal-100">Total books</p>
                <p className="mt-3 text-3xl font-semibold text-white">{books.length}</p>
              </div>
              <div className="rounded-[1.75rem] bg-gradient-to-br from-violet-500/10 via-slate-900/80 to-amber-400/10 p-5 shadow-xl shadow-violet-500/10">
                <p className="text-sm uppercase tracking-[0.24em] text-violet-200">Genres tracked</p>
                <p className="mt-3 text-3xl font-semibold text-white">{genres.length - 1}</p>
              </div>
              <div className="rounded-[1.75rem] bg-gradient-to-br from-teal-400/10 via-slate-900/80 to-amber-400/10 p-5 shadow-xl shadow-teal-500/10">
                <p className="text-sm uppercase tracking-[0.24em] text-teal-200">Newest year</p>
                <p className="mt-3 text-3xl font-semibold text-white">{stats.latest[0]?.year || '—'}</p>
              </div>
            </div>
          </div>
          <div className="rounded-[2rem] border border-slate-800/70 bg-gradient-to-br from-teal-400/10 via-slate-950/90 to-amber-400/10 p-6 shadow-2xl shadow-teal-500/10 backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.24em] text-violet-300">Quick actions</p>
            <div className="mt-6 grid gap-4 text-slate-200">
                <div className="rounded-[1.75rem] border border-teal-500/10 bg-gradient-to-br from-teal-500/10 via-slate-900/85 to-violet-500/10 p-5 shadow-glow">
                  <p className="text-sm uppercase tracking-[0.22em] text-teal-200">Tip</p>
                <p className="mt-2 font-semibold text-white">Use the Add button to capture new entries quickly.</p>
              </div>
                <div className="rounded-[1.75rem] border border-violet-500/10 bg-gradient-to-br from-violet-500/10 via-slate-900/85 to-amber-400/10 p-5 shadow-glow">
                  <p className="text-sm uppercase tracking-[0.22em] text-violet-200">Insight</p>
                <p className="mt-2 font-semibold text-white">Search and filters create a clean workflow for a growing library.</p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => (premium ? exportJSON() : onRequestUpgrade())}
                  className="inline-flex items-center gap-2 rounded-3xl bg-gradient-to-r from-teal-400 via-violet-500 to-amber-400 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-teal-500/20 transition hover:scale-[1.01]"
                >
                  Export JSON
                </button>
                <button
                  onClick={() => (premium ? exportCSV() : onRequestUpgrade())}
                  className="inline-flex items-center gap-2 rounded-3xl bg-amber-400 px-4 py-2 text-sm font-semibold text-slate-900 shadow-lg shadow-amber-400/20 transition hover:scale-[1.01]"
                >
                  Export CSV
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <div className="space-y-6">
          <div className="rounded-[2rem] border border-slate-800/70 bg-slate-950/90 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.22em] text-teal-300">
                  Library controls
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-white">Find books instantly</h2>
              </div>
              <div className="grid w-full gap-3 sm:grid-cols-3 lg:w-auto lg:grid-cols-none lg:flex lg:items-center lg:gap-3">
                <SearchBar value={search} onChange={handleSearchChange} />
                <GenreFilter value={filterGenre} onChange={handleGenreChange} />
                <button
                  onClick={openAddModal}
                  className="inline-flex items-center justify-center gap-2 rounded-3xl bg-gradient-to-r from-teal-400 via-violet-500 to-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-teal-500/20 transition hover:scale-[1.01] hover:shadow-teal-500/30"
                >
                  <FiPlus className="h-4 w-4" />
                  Add Book
                </button>
              </div>
            </div>
          </div>

          {loading ? (
            <Loader />
          ) : error && books.length === 0 ? (
            <div className="rounded-3xl border border-amber-200/70 bg-amber-50/80 p-8 text-amber-700 shadow-soft dark:border-amber-500/20 dark:bg-amber-950/40 dark:text-amber-200">
              <h3 className="text-xl font-semibold">Unable to load books</h3>
              <p className="mt-2 text-sm leading-6">There was an issue fetching the library. Please restart the server or check your connection.</p>
            </div>
          ) : visibleBooks.length === 0 ? (
            <EmptyState onAddBook={openAddModal} />
          ) : (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {visibleBooks.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  premium={premium}
                  onPin={(id) => (premium ? pinBook(id) : onRequestUpgrade())}
                  onEdit={() => openEditModal(book)}
                  onDelete={() => removeBook(book.id)}
                />
              ))}
            </div>
          )}
        </div>

        <aside className="space-y-6">
          <div className="rounded-[2rem] border border-slate-800/70 bg-slate-950/90 p-6 shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-teal-300">Library summary</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">{stats.total} books</h3>
              </div>
              <button
                onClick={() => setShowStats((prev) => !prev)}
                className="inline-flex h-12 w-12 items-center justify-center rounded-3xl border border-slate-800 bg-slate-900 text-white shadow-sm transition hover:border-teal-400 hover:bg-slate-800"
              >
                <FiArrowUp className={`h-5 w-5 transition ${showStats ? 'rotate-180' : ''}`} />
              </button>
            </div>

            {showStats && (
              <div className="mt-6 space-y-4 text-slate-200">
                {genres.map((genre) => (
                  <div key={genre} className="flex items-center justify-between rounded-3xl bg-slate-900/80 px-4 py-3">
                    <span>{genre}</span>
                    <span className="font-semibold text-white">{stats.genresCount[genre]}</span>
                  </div>
                ))}
                <div className="rounded-3xl bg-gradient-to-r from-teal-500/10 via-slate-900/80 to-violet-500/10 p-4 text-slate-100">
                  <p className="text-sm uppercase tracking-[0.2em] text-teal-200">Latest additions</p>
                  <ul className="mt-3 space-y-3 text-sm">
                    {stats.latest.map((book) => (
                      <li key={book.id} className="flex items-center gap-3">
                        <FiBookOpen className="h-4 w-4 text-teal-300" />
                        <span>{book.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          <div className="rounded-3xl border border-slate-200/70 bg-gradient-to-br from-teal-50 via-white to-violet-50 p-6 shadow-soft dark:from-slate-900 dark:via-slate-950 dark:to-slate-900 dark:border-slate-700/60">
            <div className="flex items-start gap-4">
              <div className="mt-1 rounded-3xl bg-slate-900 p-3 text-white shadow-lg shadow-slate-900/20 dark:bg-slate-100 dark:text-slate-950">
                <FiFilter className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Need book ideas?</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Use the search box to explore titles, authors, and genres instantly. Add fresh books to keep your dashboard vibrant with the teal-violet-amber palette.</p>
              </div>
            </div>
          </div>
        </aside>
      </div>

      <Modal isOpen={isModalOpen} onClose={closeModal} title={selectedBook ? 'Edit Book' : 'Add New Book'}>
        <BookForm
          initialData={selectedBook}
          loading={isUpdating}
          onSubmit={selectedBook ? updateBook : createBook}
          onCancel={closeModal}
        />
      </Modal>

      <Toast message={toast.message} type={toast.type} isVisible={toast.visible} />
    </section>
  );
}

export default Home;
