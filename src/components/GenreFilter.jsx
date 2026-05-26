function GenreFilter({ value, onChange }) {
  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-slate-600 dark:text-slate-300">Genre</label>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none transition focus:border-teal-400 focus:ring-2 focus:ring-teal-400/20"
      >
        <option>All</option>
        <option>Fiction</option>
        <option>Non Fiction</option>
        <option>Self Help</option>
        <option>Science Fiction</option>
        <option>Biography</option>
        <option>Mystery</option>
        <option>History</option>
      </select>
    </div>
  );
}

export default GenreFilter;
