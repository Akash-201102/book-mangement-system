import { motion } from 'framer-motion';

function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/70 px-4 py-6 backdrop-blur-xl">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.97 }}
        className="w-full max-w-2xl overflow-hidden rounded-[2rem] border border-slate-800/70 bg-slate-950 shadow-2xl shadow-slate-950/40"
      >
        <div className="border-b border-slate-800/70 bg-gradient-to-r from-teal-400/10 via-slate-950/80 to-amber-400/10 px-6 py-5">
          <h2 className="text-xl font-semibold text-white">{title}</h2>
          <p className="mt-1 text-sm text-slate-400">Add or update your library entry with clean, validated book data.</p>
        </div>
        <div className="mt-6 px-6 pb-6">{children}</div>
      </motion.div>
    </div>
  );
}

export default Modal;
