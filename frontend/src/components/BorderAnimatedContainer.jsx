function BorderAnimatedContainer({ children }) {
  return (
    <div className="w-full h-full rounded-3xl border border-slate-800/70 bg-slate-950/80 shadow-[0_20px_80px_rgba(15,23,42,0.3)] overflow-hidden">
      {children}
    </div>
  );
}
export default BorderAnimatedContainer;
