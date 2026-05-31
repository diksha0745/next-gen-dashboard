export default function Loading() {
  return (
    <div className="flex min-h-screen bg-neutral-950 p-4 sm:p-6 lg:p-8 animate-pulse">
      {/* Sidebar Placeholder */}
      <div className="hidden md:block w-20 lg:w-64 border-r border-neutral-900 pr-4" />
      
      {/* Main Grid Content Template [cite: 89, 92] */}
      <main className="flex-1 max-w-7xl mx-auto w-full space-y-4">
        {/* Banner Hero Skeleton [cite: 93] */}
        <div className="h-40 w-full bg-neutral-900/60 rounded-3xl border border-neutral-800/40" />
        
        {/* Course Card Skeletons [cite: 94] */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4].map((id) => (
            <div key={id} className="h-48 bg-neutral-900/40 rounded-2xl border border-neutral-800/40 p-5 space-y-4">
              <div className="h-10 w-10 bg-neutral-800 rounded-xl" />
              <div className="h-4 w-3/4 bg-neutral-800 rounded-md" />
              <div className="h-2 w-full bg-neutral-800 rounded-full" />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
