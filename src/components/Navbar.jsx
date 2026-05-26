import { FiBook, FiMoon, FiSun, FiStar } from 'react-icons/fi';

function Navbar({ themeConfig, darkMode, onToggle, premium, onPremiumToggle }) {
  return (
    <header className="border-b border-slate-900/10 bg-slate-950/95 backdrop-blur-xl shadow-[0_25px_120px_-60px_rgba(0,0,0,0.35)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-teal-400 via-violet-500 to-amber-400 text-white shadow-lg shadow-teal-500/20">
            <FiBook className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Bookshelf</p>
            <h1 className="text-lg font-semibold text-white">Book Management System</h1>
            <p className="text-sm text-slate-400">Modern library admin panel</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onPremiumToggle}
            className={`inline-flex items-center gap-2 rounded-3xl px-4 py-2 text-sm font-semibold shadow transition ${premium ? 'bg-amber-400 text-slate-950 shadow-amber-400/20' : 'bg-slate-800 text-white hover:bg-amber-500/90'}`}>
            <FiStar className="h-4 w-4" />
            {premium ? 'Premium' : 'Upgrade'}
          </button>

          <button
            type="button"
            onClick={onToggle}
            className="inline-flex items-center gap-2 rounded-3xl bg-gradient-to-r from-teal-400 via-violet-500 to-amber-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-teal-500/20 transition hover:scale-[1.01] hover:shadow-teal-500/30"
          >
            {darkMode ? <FiSun className="h-4 w-4" /> : <FiMoon className="h-4 w-4" />}
            {themeConfig.label} Mode
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
