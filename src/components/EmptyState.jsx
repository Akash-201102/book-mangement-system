import { FiBookOpen, FiPlusCircle } from 'react-icons/fi';

function EmptyState({ onAddBook }) {
  return (
    <div className="rounded-[2rem] border border-slate-800/70 bg-gradient-to-br from-teal-950/90 via-violet-950/70 to-amber-950/80 p-10 text-center shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 via-violet-500 to-amber-400 text-white shadow-xl shadow-teal-500/20">
        <FiBookOpen className="h-8 w-8" />
      </div>
      <h2 className="mt-6 text-3xl font-semibold text-white">No books found</h2>
      <p className="mt-3 text-sm leading-6 text-slate-300">
        Your library is empty or no items match the current search and filter. Add a new book to keep the dashboard lively.
      </p>
      <button
        onClick={onAddBook}
        className="mt-6 inline-flex items-center gap-2 rounded-3xl bg-gradient-to-r from-teal-400 via-violet-500 to-amber-400 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-500/20 transition hover:scale-[1.01]"
      >
        <FiPlusCircle className="h-5 w-5" />
        Add first book
      </button>
    </div>
  );
}

export default EmptyState;
