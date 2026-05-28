export default function Loading() {
  return (
    <div className="grid min-h-screen place-items-center bg-[#04070f]">
      <div className="flex flex-col items-center gap-4">
        <div className="h-14 w-14 animate-spin rounded-full border-2 border-cyan-300/30 border-t-cyan-300" />
        <p className="text-sm tracking-[0.22em] text-slate-300">LOADING PORTFOLIO</p>
      </div>
    </div>
  );
}

