import { Search, MapPin, List, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export const TripSearch = () => {
  return (
    <section className="bg-[#020617] py-20 px-4 md:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-blue-500 text-xs md:text-sm font-bold tracking-[0.4em] uppercase mb-12 block text-center"
        >
          CHOOSE YOUR TRIP
        </motion.span>

        <div className="w-full max-w-5xl">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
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
