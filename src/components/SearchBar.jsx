import { FiSearch } from 'react-icons/fi';

function SearchBar({ value, onChange }) {
  return (
    <label className="relative block w-full">
      <span className="sr-only">Search books</span>
      <FiSearch className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search by title or author"
        className="w-full rounded-3xl border border-slate-700 bg-slate-900 py-3 pl-11 pr-4 text-sm text-white outline-none transition focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20"
      />
    </label>
  );
}

export default SearchBar;
