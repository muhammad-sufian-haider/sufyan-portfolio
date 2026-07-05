export function ChartSkeleton() {
  return (
    <div className="h-[260px] w-full rounded-xl overflow-hidden relative">
      {/* Shimmer base */}
      <div className="absolute inset-0 bg-[#0d1227] animate-pulse rounded-xl" />
      {/* Fake bars */}
      <div className="absolute bottom-6 left-6 right-6 flex items-end gap-4 h-40">
        {[65, 90, 45, 78, 55, 82].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t-md animate-pulse"
            style={{
              height: `${h}%`,
              background: "rgba(0,212,255,0.08)",
              animationDelay: `${i * 0.1}s`,
            }}
          />
        ))}
      </div>
      {/* Shimmer overlay */}
      <div
        className="absolute inset-0 rounded-xl"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(0,212,255,0.03) 50%, transparent 100%)",
          animation: "skeleton-shimmer 2s ease-in-out infinite",
        }}
      />
    </div>
  );
}
