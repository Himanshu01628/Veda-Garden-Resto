export default function Loading() {
  return (
    <div className="fixed inset-0 bg-[#fff8f5] z-[100] flex flex-col pt-24 px-6 md:px-12 lg:px-24">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-[100px] animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#a13916]/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1s' }}></div>
      
      <div className="relative z-10 max-w-7xl mx-auto w-full h-full flex flex-col">
        {/* Header Skeleton */}
        <div className="flex justify-between items-center mb-16">
          <div className="w-48 h-10 bg-[#e8dbd5] rounded-md animate-shimmer relative overflow-hidden glass"></div>
          <div className="hidden md:flex gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-20 h-6 bg-[#e8dbd5] rounded-md animate-shimmer relative overflow-hidden glass" style={{ animationDelay: `${i * 0.1}s` }}></div>
            ))}
          </div>
        </div>

        {/* Hero Section Skeleton */}
        <div className="flex flex-col items-center justify-center flex-1 mt-[-10vh]">
          <div className="w-32 h-6 bg-[#e8dbd5] rounded-full mb-8 animate-shimmer glass relative overflow-hidden"></div>
          
          <div className="w-3/4 max-w-4xl h-16 md:h-24 bg-[#e8dbd5] rounded-xl mb-6 animate-shimmer glass relative overflow-hidden" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-2/3 max-w-3xl h-16 md:h-24 bg-[#e8dbd5] rounded-xl mb-10 animate-shimmer glass relative overflow-hidden" style={{ animationDelay: '0.3s' }}></div>
          
          <div className="w-1/2 max-w-xl h-6 bg-[#e8dbd5] rounded-md mb-4 animate-shimmer glass relative overflow-hidden" style={{ animationDelay: '0.4s' }}></div>
          <div className="w-1/3 max-w-md h-6 bg-[#e8dbd5] rounded-md mb-12 animate-shimmer glass relative overflow-hidden" style={{ animationDelay: '0.5s' }}></div>
          
          <div className="flex gap-6">
            <div className="w-40 h-14 bg-[#e8dbd5] rounded-full animate-shimmer glass relative overflow-hidden" style={{ animationDelay: '0.6s' }}></div>
            <div className="w-40 h-14 bg-[#e8dbd5] rounded-full animate-shimmer glass relative overflow-hidden" style={{ animationDelay: '0.7s' }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}
