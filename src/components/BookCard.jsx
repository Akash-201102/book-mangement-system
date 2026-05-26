import { motion } from 'framer-motion';
import { FiEdit3, FiTrash2, FiBookOpen } from 'react-icons/fi';

const genrePalette = {
  Fiction: {
    gradient: 'from-teal-950 via-teal-900 to-slate-950',
    border: 'border-teal-500/20',
    shadow: 'shadow-teal-500/20',
    accent: 'text-teal-200',
    badge: 'bg-teal-800/85 text-teal-100',
    icon: 'text-teal-300',
    top: 'from-teal-400 via-teal-300 to-teal-200',
    button: 'border-teal-200 bg-teal-50 text-teal-700 hover:bg-teal-100 dark:border-teal-500/30 dark:bg-teal-500/10 dark:text-teal-200',
  },
  'Non Fiction': {
    gradient: 'from-orange-950 via-orange-900 to-slate-950',
    border: 'border-orange-500/20',
    shadow: 'shadow-orange-500/20',
    accent: 'text-orange-200',
    badge: 'bg-orange-800/85 text-orange-100',
    icon: 'text-orange-300',
    top: 'from-orange-400 via-orange-300 to-orange-200',
    button: 'border-orange-200 bg-orange-50 text-orange-700 hover:bg-orange-100 dark:border-orange-500/30 dark:bg-orange-500/10 dark:text-orange-200',
  },
  'Self Help': {
    gradient: 'from-violet-950 via-violet-900 to-slate-950',
    border: 'border-violet-500/20',
    shadow: 'shadow-violet-500/20',
    accent: 'text-violet-200',
    badge: 'bg-violet-800/85 text-violet-100',
    icon: 'text-violet-300',
    top: 'from-violet-400 via-violet-300 to-violet-200',
    button: 'border-violet-200 bg-violet-50 text-violet-700 hover:bg-violet-100 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-200',
  },
  'Science Fiction': {
    gradient: 'from-sky-950 via-sky-900 to-slate-950',
    border: 'border-sky-500/20',
    shadow: 'shadow-sky-500/20',
    accent: 'text-sky-200',
    badge: 'bg-sky-800/85 text-sky-100',
    icon: 'text-sky-300',
    top: 'from-sky-400 via-sky-300 to-sky-200',
    button: 'border-sky-200 bg-sky-50 text-sky-700 hover:bg-sky-100 dark:border-sky-500/30 dark:bg-sky-500/10 dark:text-sky-200',
  },
  Biography: {
    gradient: 'from-emerald-950 via-emerald-900 to-slate-950',
    border: 'border-emerald-500/20',
    shadow: 'shadow-emerald-500/20',
    accent: 'text-emerald-200',
    badge: 'bg-emerald-800/85 text-emerald-100',
    icon: 'text-emerald-300',
    top: 'from-emerald-400 via-emerald-300 to-emerald-200',
    button: 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200',
  },
  Mystery: {
    gradient: 'from-purple-950 via-purple-900 to-slate-950',
    border: 'border-purple-500/20',
    shadow: 'shadow-purple-500/20',
    accent: 'text-purple-200',
    badge: 'bg-purple-800/85 text-purple-100',
    icon: 'text-purple-300',
    top: 'from-purple-400 via-purple-300 to-purple-200',
    button: 'border-purple-200 bg-purple-50 text-purple-700 hover:bg-purple-100 dark:border-purple-500/30 dark:bg-purple-500/10 dark:text-purple-200',
  },
  History: {
    gradient: 'from-amber-950 via-amber-900 to-slate-950',
    border: 'border-amber-500/20',
    shadow: 'shadow-amber-500/20',
    accent: 'text-amber-200',
    badge: 'bg-amber-800/85 text-amber-100',
    icon: 'text-amber-300',
    top: 'from-amber-400 via-amber-300 to-amber-200',
    button: 'border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200',
  },
  default: {
    gradient: 'from-teal-950 via-violet-950 to-amber-950',
    border: 'border-slate-800/70',
    shadow: 'shadow-slate-950/20',
    accent: 'text-slate-200',
    badge: 'bg-slate-800/90 text-teal-200',
    icon: 'text-teal-300',
    top: 'from-teal-400 via-violet-500 to-amber-400',
    button: 'border-teal-200 bg-teal-50 text-teal-700 hover:bg-teal-100 dark:border-teal-500/30 dark:bg-teal-500/10 dark:text-teal-200',
  },
};

function BookCard({ book, onEdit, onDelete, premium, onPin }) {
  const palette = genrePalette[book.genre] || genrePalette.default;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6 }}
      className={`group relative overflow-hidden rounded-[2rem] border ${palette.border} bg-gradient-to-br ${palette.gradient} p-5 shadow-2xl ${palette.shadow} transition duration-300 hover:shadow-2xl hover:shadow-teal-500/20`}
    >
      <div className={`absolute inset-x-0 top-0 h-2 bg-gradient-to-r ${palette.top}`} />
      <div className="relative flex items-center justify-between gap-3">
        <span className={`inline-flex items-center gap-2 rounded-full ${palette.badge} px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] ${palette.accent} shadow-sm`}> 
          <FiBookOpen className={`h-3.5 w-3.5 ${palette.icon}`} />
          {book.genre}
        </span>
        <div className="flex items-center gap-2">
          {premium && (
            <button
              onClick={() => onPin && onPin(book.id)}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl ${palette.button} ${book.pinned ? 'ring-2 ring-amber-300' : ''}`}
              aria-label="Pin book"
            >
              <FiBookOpen className="h-5 w-5" />
            </button>
          )}
          <button
            onClick={onEdit}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl ${palette.button}`}
            aria-label="Edit book"
          >
            <FiEdit3 className="h-5 w-5" />
          </button>
          <button
            onClick={onDelete}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl ${palette.button}`}
            aria-label="Delete book"
          >
            <FiTrash2 className="h-5 w-5" />
          </button>
        </div>
      </div>
      <div className="mt-6 space-y-4">
        <div>
          <h3 className="text-xl font-semibold text-slate-100">{book.title}</h3>
          <p className="mt-1 text-sm text-slate-400">by {book.author}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-3xl bg-slate-900/80 p-4 text-sm text-slate-100">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Published</p>
            <p className="mt-1 font-semibold">{book.year}</p>
          </div>
          <div className="rounded-3xl bg-slate-900/80 p-4 text-sm text-slate-100">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Book ID</p>
            <p className="mt-1 font-semibold">{book.id}</p>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default BookCard;
