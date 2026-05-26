function Toast({ message, type, isVisible }) {
  if (!isVisible) return null;

  const colors = {
    success: 'bg-teal-500 text-slate-950',
    error: 'bg-violet-500 text-white',
    warning: 'bg-amber-500 text-slate-950',
  };

  return (
    <div className="fixed right-4 bottom-4 z-50">
      <div className={`max-w-sm rounded-[2rem] border border-white/10 px-5 py-4 shadow-2xl shadow-slate-950/25 ${colors[type]}`}>
        <p className="text-sm font-semibold">{message}</p>
      </div>
    </div>
  );
}

export default Toast;
