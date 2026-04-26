import { Search, MapPin, List, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export const TravelHero = () => {
  return (
    <section className="relative bg-[#020617] pt-20 pb-32 px-4 md:px-6 lg:px-8">
      {/* Cobalt Blue Container */}
      <div className="relative max-w-7xl mx-auto bg-[#2563eb] rounded-[3rem] overflow-hidden min-h-[500px] flex flex-col items-center justify-center px-6 py-20">
        {/* Dotted Map Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
            maskImage: 'url("https://www.transparenttextures.com/patterns/carbon-fibre.png")', // Placeholder for a map-like feel if needed, but I'll use a simpler approach
          }}
        />
        
        {/* Subtle World Map Silhouette (Using a simplified SVG pattern or image if possible) */}
        <div className="absolute inset-0 opacity-10 mix-blend-overlay pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/world-map.png')] bg-center bg-no-repeat bg-contain" />

        {/* Content */}
        <div className="relative z-10 text-center max-w-3xl">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white text-xs md:text-sm font-bold tracking-[0.3em] uppercase mb-4 block"
          >
            CHOOSE YOUR TRIP
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white text-5xl md:text-7xl lg:text-8xl font-serif mb-6 leading-tight"
          >
            Start Your Vacation Now
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/90 text-sm md:text-base lg:text-lg leading-[1.8] max-w-2xl mx-auto"
          >
            Minim malesuada nullam, dapibus netus morbi, parturient! Ullamco. 
            Commodi pede porta, mauris expedita dolore.
          </motion.p>
        </div>

        {/* Overlapping Search Card */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-full max-w-6xl px-4 z-20">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl lg:rounded-full shadow-2xl p-4 lg:p-2 flex flex-col lg:flex-row items-stretch lg:items-center gap-4 lg:gap-0"
          >
            {/* Search Place */}
            <div className="flex-1 flex items-center gap-4 px-6 py-4 lg:py-2 hover:bg-gray-50 transition-colors rounded-xl lg:rounded-none group cursor-pointer">
              <div className="p-3 bg-blue-50 rounded-full group-hover:bg-blue-100 transition-colors">
                <Search className="text-[#2563eb] w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-black font-bold text-sm">Search Place..</span>
                <span className="text-gray-400 text-xs">Insert Keyword..</span>
              </div>
            </div>

            <div className="hidden lg:block w-[1px] h-12 bg-gray-100" />

            {/* Destinations */}
            <div className="flex-1 flex items-center gap-4 px-6 py-4 lg:py-2 hover:bg-gray-50 transition-colors rounded-xl lg:rounded-none group cursor-pointer">
              <div className="p-3 bg-blue-50 rounded-full group-hover:bg-blue-100 transition-colors">
                <MapPin className="text-[#2563eb] w-5 h-5" />
              </div>
              <div className="flex flex-col flex-1">
                <span className="text-black font-bold text-sm">Destinations..</span>
                <span className="text-gray-400 text-xs">Enter Destination..</span>
              </div>
              <ChevronDown className="text-gray-300 w-4 h-4" />
            </div>

            <div className="hidden lg:block w-[1px] h-12 bg-gray-100" />

            {/* Categories */}
            <div className="flex-1 flex items-center gap-4 px-6 py-4 lg:py-2 hover:bg-gray-50 transition-colors rounded-xl lg:rounded-none group cursor-pointer">
              <div className="p-3 bg-blue-50 rounded-full group-hover:bg-blue-100 transition-colors">
                <List className="text-[#2563eb] w-5 h-5" />
              </div>
              <div className="flex flex-col flex-1">
                <span className="text-black font-bold text-sm">Categories..</span>
                <span className="text-gray-400 text-xs">Choose Categories..</span>
              </div>
              <ChevronDown className="text-gray-300 w-4 h-4" />
            </div>

            {/* Action Button */}
            <div className="lg:pl-4 p-2 lg:p-0">
              <button className="w-full lg:w-auto bg-[#2563eb] hover:bg-blue-700 text-white font-bold text-sm tracking-wider px-10 py-5 rounded-xl lg:rounded-full transition-all hover:shadow-lg active:scale-95 uppercase">
                INQUIRY NOW
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
