import { Search, MapPin, List, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export const TripSearch = () => {
  return (
    <section className="bg-[#020617] py-24 px-6 md:px-12 relative">
      <div className="max-w-7xl mx-auto">
        {/* Main Cobalt Blue Container */}
        <div className="relative bg-[#2563eb] rounded-[3rem] overflow-hidden px-8 py-24 md:py-32 text-center shadow-2xl">
          {/* Dotted World Map Background Pattern */}
          <div 
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
              backgroundSize: '24px 24px',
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
          <div className="relative z-10 max-w-3xl mx-auto">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-white text-xs font-bold tracking-[0.4em] uppercase mb-6 block"
            >
              CHOOSE YOUR TRIP
            </motion.span>

            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-white text-5xl md:text-7xl font-serif mb-8 leading-tight"
            >
              Start Your Vacation Now
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-white/90 text-lg md:text-xl leading-loose max-w-2xl mx-auto"
            >
              Minim malesuada nullam, dapibus netus morbi, parturient! Ullamco. Commodi pede porta, mauris expedita dolore.
            </motion.p>
          </div>
        </div>

        {/* Overlapping Search Bar Card */}
        <div className="relative -mt-16 md:-mt-12 px-4 z-20">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-3xl lg:rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] p-4 lg:p-2 flex flex-col lg:flex-row items-stretch lg:items-center gap-2 lg:gap-0 max-w-6xl mx-auto"
          >
            {/* Search Place */}
            <div className="flex-[1.2] flex items-center gap-4 px-8 py-5 lg:py-6 hover:bg-gray-50 transition-all rounded-2xl group cursor-pointer border-b lg:border-b-0 lg:border-r border-gray-100">
              <div className="p-3 bg-blue-50 rounded-full group-hover:bg-blue-100 transition-colors">
                <Search className="text-[#2563eb] w-5 h-5" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-black font-bold text-sm mb-0.5">Search Place..</span>
                <span className="text-gray-400 text-xs">Insert Keyword..</span>
              </div>
            </div>

            {/* Destinations */}
            <div className="flex-1 flex items-center gap-4 px-8 py-5 lg:py-6 hover:bg-gray-50 transition-all rounded-2xl group cursor-pointer border-b lg:border-b-0 lg:border-r border-gray-100">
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
            <div className="flex-1 flex items-center gap-4 px-8 py-5 lg:py-6 hover:bg-gray-50 transition-all rounded-2xl group cursor-pointer lg:border-r border-gray-100">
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
            <div className="lg:pl-6 p-2 lg:p-0 flex-shrink-0">
              <button className="w-full lg:w-auto bg-[#2563eb] hover:bg-blue-700 text-white font-bold text-sm tracking-widest px-10 py-5 rounded-xl transition-all hover:shadow-lg active:scale-95 uppercase">
                INQUIRY NOW
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
