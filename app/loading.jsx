export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gtn-teal to-gtn-accent flex items-center justify-center">
      <div className="text-center">
        {/* Animated Logo Circle */}
        <div className="relative w-32 h-32 mx-auto mb-8">
          {/* Outer spinning ring */}
          <div className="absolute inset-0 border-4 border-gtn-cream border-t-transparent rounded-full animate-spin"></div>
          
          {/* Inner pulsing circle */}
          <div className="absolute inset-4 bg-gtn-accent rounded-full animate-pulse flex items-center justify-center">
            <div className="text-white font-bold text-3xl">GTN</div>
          </div>
        </div>

        {/* Loading text */}
        <h2 className="text-2xl font-bold text-white mb-2">GTN Trading PLC</h2>
        <p className="text-gtn-cream text-lg animate-pulse">Loading...</p>
        
        {/* Dot animation */}
        <div className="flex justify-center gap-2 mt-4">
          <div className="w-3 h-3 bg-gtn-cream rounded-full animate-bounce"></div>
          <div className="w-3 h-3 bg-gtn-cream rounded-full animate-bounce delay-100"></div>
          <div className="w-3 h-3 bg-gtn-cream rounded-full animate-bounce delay-200"></div>
        </div>
      </div>
    </div>
  )
}
