function UsersLoadingSkeleton() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((item) => (
        <div
          key={item}
          className="animate-pulse rounded-[24px] border border-slate-700/60 bg-slate-900/80 p-4 shadow-soft"
        >
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-slate-700"></div>
            <div className="flex-1 space-y-2">
              <div className="h-3 w-3/4 rounded-full bg-slate-700"></div>
              <div className="h-3 w-1/2 rounded-full bg-slate-700"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
export default UsersLoadingSkeleton;
