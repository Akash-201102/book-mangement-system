import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Home from './pages/Home.jsx';
import Navbar from './components/Navbar.jsx';
import { moon, sun } from './utils/constants.js';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const stored = window.localStorage.getItem('bookshelf-theme');
    return stored ? JSON.parse(stored) : false;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    window.localStorage.setItem('bookshelf-theme', JSON.stringify(darkMode));
  }, [darkMode]);

  const themeConfig = useMemo(
    () => ({
      label: darkMode ? 'Light' : 'Dark',
      icon: darkMode ? sun : moon,
    }),
    [darkMode]
  );

  const [premium, setPremium] = useState(() => {
    const stored = window.localStorage.getItem('bookshelf-premium');
    return stored ? JSON.parse(stored) : false;
  });

  useEffect(() => {
    window.localStorage.setItem('bookshelf-premium', JSON.stringify(premium));
  }, [premium]);

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100 transition-colors duration-300">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.22),transparent_25%),radial-gradient(circle_at_top_left,_rgba(168,85,247,0.22),transparent_28%),radial-gradient(circle_at_top_right,_rgba(16,185,129,0.18),transparent_28%)] blur-3xl" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-[radial-gradient(circle_at_bottom,_rgba(14,165,233,0.16),transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(234,179,8,0.18),transparent_28%),radial-gradient(circle_at_bottom_left,_rgba(168,85,247,0.16),transparent_30%)] blur-3xl" />
      <Navbar
        themeConfig={themeConfig}
        darkMode={darkMode}
        onToggle={() => setDarkMode((prev) => !prev)}
        premium={premium}
        onPremiumToggle={() => setPremium((p) => !p)}
      />
      <main className="relative mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={darkMode ? 'dark' : 'light'}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
          >
            <Home premium={premium} onRequestUpgrade={() => setPremium(true)} />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
