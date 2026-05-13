function MessagesLoadingSkeleton() {
  return (
    <div className="mx-auto max-w-4xl space-y-4">
      {[...Array(5)].map((_, index) => (
        <div
          key={index}
          className={`flex ${index % 2 === 0 ? "justify-start" : "justify-end"}`}
        >
          <div className="animate-pulse rounded-[28px] bg-slate-900/80 px-6 py-4 text-slate-500 shadow-soft" style={{ minWidth: "220px" }}>
            <div className="mb-3 h-3 w-28 rounded-full bg-slate-700"></div>
            <div className="space-y-2">
              <div className="h-3 w-44 rounded-full bg-slate-700"></div>
              <div className="h-3 w-32 rounded-full bg-slate-700"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
export default MessagesLoadingSkeleton;
