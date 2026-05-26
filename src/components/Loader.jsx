function Loader() {
  return (
    <div className="rounded-[2rem] border border-slate-800/70 bg-slate-950/90 p-12 text-center shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
      <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 via-violet-500 to-amber-400 text-white shadow-xl shadow-teal-500/25">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-900 border-t-white" />
      </div>
      <p className="mt-6 text-lg font-semibold text-white">Loading books</p>
      <p className="mt-2 text-sm text-slate-400">Hang tight while your library dashboard syncs with the server.</p>
    </div>
  );
}

export default Loader;
