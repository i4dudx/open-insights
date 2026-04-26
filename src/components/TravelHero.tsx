import { Search, MapPin, List, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export const TravelHero = () => {
  return (
    <section className="relative pt-32 pb-48 px-6 md:px-12 bg-[#020617] overflow-visible">
      <div className="max-w-7xl mx-auto">
        {/* Main Cobalt Blue Container */}
        <div className="relative bg-[#2563eb] rounded-[50px] overflow-hidden px-8 py-20 md:py-40 text-center shadow-2xl">
          {/* Dotted World Map Background Pattern */}
          <div 
            className="absolute inset-0 opacity-25 pointer-events-none mix-blend-overlay"
            style={{
              backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
              backgroundSize: '20px 20px',
              maskImage: 'url("https://www.transparenttextures.com/patterns/world-map.png")',
              WebkitMaskImage: 'url("https://www.transparenttextures.com/patterns/world-map.png")',
              maskSize: 'contain',
              WebkitMaskSize: 'contain',
              maskRepeat: 'no-repeat',
              WebkitMaskRepeat: 'no-repeat',
              maskPosition: 'center',
              WebkitMaskPosition: 'center'
            }}
          />

          {/* Text Content */}
          <div className="relative z-10 max-w-4xl mx-auto">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-white text-xs md:text-sm font-bold tracking-[0.5em] uppercase mb-8 block"
            >
              CHOOSE YOUR TRIP
            </motion.span>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-white text-5xl md:text-7xl lg:text-9xl font-serif mb-10 leading-[1.1] italic lg:not-italic"
            >
              Start Your Vacation Now
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-white/90 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto font-light"
            >
              Minim malesuada nullam, dapibus netus morbi. Rutrum dictumst non litora pulvinar platea curabitur platea litora.
            </motion.p>
          </div>
        </div>

        {/* Overlapping Search Bar Card */}
        <div className="relative -mt-12 md:-mt-16 px-4 z-20">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-[2rem] shadow-[0_30px_60px_rgba(0,0,0,0.3)] p-2 flex flex-col lg:flex-row items-center max-w-6xl mx-auto"
          >
            {/* Search Place */}
            <div className="flex-1 w-full lg:w-auto flex items-center gap-4 px-8 py-6 lg:border-r border-gray-100 group cursor-pointer hover:bg-gray-50/50 transition-colors rounded-t-[1.5rem] lg:rounded-l-[1.5rem] lg:rounded-t-none">
              <div className="p-3 bg-blue-50 rounded-full group-hover:bg-blue-100 transition-colors">
                <Search className="text-[#1D4ED8] w-5 h-5" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-black font-bold text-[15px]">Search Place..</span>
                <span className="text-gray-400 text-xs">Insert Keyword..</span>
              </div>
            </div>

            {/* Destinations */}
            <div className="flex-1 w-full lg:w-auto flex items-center gap-4 px-8 py-6 lg:border-r border-gray-100 group cursor-pointer hover:bg-gray-50/50 transition-colors">
              <div className="p-3 bg-blue-50 rounded-full group-hover:bg-blue-100 transition-colors">
                <MapPin className="text-[#1D4ED8] w-5 h-5" />
              </div>
              <div className="flex flex-col text-left flex-1">
                <span className="text-black font-bold text-[15px]">Destinations..</span>
                <span className="text-gray-400 text-xs">All Destinations</span>
              </div>
              <ChevronDown className="text-gray-300 w-4 h-4" />
            </div>

            {/* Categories */}
            <div className="flex-1 w-full lg:w-auto flex items-center gap-4 px-8 py-6 group cursor-pointer hover:bg-gray-50/50 transition-colors">
              <div className="p-3 bg-blue-50 rounded-full group-hover:bg-blue-100 transition-colors">
                <List className="text-[#1D4ED8] w-5 h-5" />
              </div>
              <div className="flex flex-col text-left flex-1">
                <span className="text-black font-bold text-[15px]">Categories..</span>
                <span className="text-gray-400 text-xs">All Categories</span>
              </div>
              <ChevronDown className="text-gray-300 w-4 h-4" />
            </div>

            {/* Action Button */}
            <div className="w-full lg:w-auto p-2">
              <button className="w-full lg:w-auto bg-[#1D4ED8] hover:bg-blue-700 text-white font-bold text-xs tracking-widest px-10 py-5 rounded-2xl transition-all hover:shadow-lg hover:-translate-y-0.5 uppercase">
                INQUIRY NOW
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
