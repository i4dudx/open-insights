import { Search, MapPin, List, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export const TravelHero = () => {
  return (
    <section className="relative bg-[#020617] pt-10 pb-20 px-4 md:px-6 lg:px-8">
      {/* Cobalt Blue Container */}
      <div className="relative max-w-7xl mx-auto bg-[#2563eb] rounded-[3.5rem] overflow-visible min-h-[600px] flex flex-col items-center justify-center px-6 py-20">
        {/* Dotted Map Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none rounded-[3.5rem] overflow-hidden"
          style={{
            backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
            backgroundSize: '30px 30px',
          }}
        />
        
        {/* Subtle World Map Silhouette */}
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none bg-center bg-no-repeat bg-contain rounded-[3.5rem]" 
          style={{ 
            backgroundImage: "url('https://www.transparenttextures.com/patterns/world-map.png')",
            mixBlendMode: 'overlay'
          }} 
        />

        {/* Content */}
        <div className="relative z-10 text-center max-w-4xl px-4">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-white text-xs md:text-sm font-bold tracking-[0.4em] uppercase mb-6 block"
          >
            CHOOSE YOUR TRIP
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white text-5xl md:text-7xl lg:text-[5.5rem] font-serif mb-8 leading-[1.1]"
          >
            Start Your Vacation Now
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/90 text-base md:text-lg lg:text-xl leading-[2] max-w-2xl mx-auto font-light"
          >
            Minim malesuada nullam, dapibus netus morbi, parturient! Ullamco. 
            Commodi pede porta, mauris expedita dolore.
          </motion.p>
        </div>

        {/* Overlapping Search Card - Positioned at bottom center */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-full max-w-5xl px-4 z-30">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-3xl lg:rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.15)] p-4 lg:p-3 flex flex-col lg:flex-row items-stretch lg:items-center gap-2 lg:gap-0"
          >
            {/* Search Place */}
            <div className="flex-[1.2] flex items-center gap-4 px-8 py-5 lg:py-4 hover:bg-gray-50 transition-all rounded-2xl lg:rounded-l-full group cursor-pointer border-b lg:border-b-0 lg:border-r border-gray-100">
              <div className="p-3 bg-blue-50 rounded-full group-hover:bg-blue-100 transition-colors">
                <Search className="text-[#2563eb] w-5 h-5" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-black font-bold text-sm mb-0.5">Search Place..</span>
                <span className="text-gray-400 text-xs">Insert Keyword..</span>
              </div>
            </div>

            {/* Destinations */}
            <div className="flex-1 flex items-center gap-4 px-8 py-5 lg:py-4 hover:bg-gray-50 transition-all rounded-2xl lg:rounded-none group cursor-pointer border-b lg:border-b-0 lg:border-r border-gray-100">
              <div className="p-3 bg-blue-50 rounded-full group-hover:bg-blue-100 transition-colors">
                <MapPin className="text-[#2563eb] w-5 h-5" />
              </div>
              <div className="flex flex-col text-left flex-1">
                <span className="text-black font-bold text-sm mb-0.5">Destinations..</span>
                <span className="text-gray-400 text-xs">Enter Destination..</span>
              </div>
              <ChevronDown className="text-gray-300 w-4 h-4" />
            </div>

            {/* Categories */}
            <div className="flex-1 flex items-center gap-4 px-8 py-5 lg:py-4 hover:bg-gray-50 transition-all rounded-2xl lg:rounded-none group cursor-pointer">
              <div className="p-3 bg-blue-50 rounded-full group-hover:bg-blue-100 transition-colors">
                <List className="text-[#2563eb] w-5 h-5" />
              </div>
              <div className="flex flex-col text-left flex-1">
                <span className="text-black font-bold text-sm mb-0.5">Categories..</span>
                <span className="text-gray-400 text-xs">Choose Categories..</span>
              </div>
              <ChevronDown className="text-gray-300 w-4 h-4" />
            </div>

            {/* Action Button */}
            <div className="lg:pl-2 p-2 lg:p-0">
              <button className="w-full lg:w-auto bg-[#2563eb] hover:bg-blue-700 text-white font-bold text-sm tracking-widest px-12 py-5 rounded-2xl lg:rounded-full transition-all hover:shadow-lg active:scale-95 uppercase">
                INQUIRY NOW
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

