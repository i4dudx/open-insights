import { Search, MapPin, List, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export const TripSearch = () => {
  return (
    <section className="bg-[#020617] py-24 px-6 md:px-12 relative overflow-visible">
      <div className="max-w-7xl mx-auto">
        {/* Main Cobalt Blue Container */}
        <div className="relative bg-[#2563eb] rounded-[3.5rem] overflow-hidden px-8 py-24 md:py-40 text-center shadow-2xl">
          {/* Dotted World Map Background Pattern */}
          <div 
            className="absolute inset-0 opacity-15 pointer-events-none mix-blend-overlay"
            style={{
              backgroundImage: `radial-gradient(circle, white 1.5px, transparent 1.5px)`,
              backgroundSize: '28px 28px',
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
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-white text-xs md:text-sm font-bold tracking-[0.4em] uppercase mb-8 block"
            >
              ESCOLHA SUA VIAGEM
            </motion.span>

            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-white text-5xl md:text-8xl font-serif mb-10 leading-[1.1]"
            >
              Comece Suas Férias Agora
            </motion.h2>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-white/90 text-lg md:text-xl leading-loose max-w-3xl mx-auto font-light"
            >
              Descubra o mundo conosco. Oferecemos as melhores opções de viagens personalizadas para você e sua família aproveitarem cada momento.
            </motion.p>
          </div>
        </div>

        {/* Overlapping Search Bar Card */}
        <div className="relative -mt-20 md:-mt-16 px-4 z-20">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-3xl lg:rounded-2xl shadow-[0_30px_60px_rgba(0,0,0,0.2)] p-4 lg:p-3 flex flex-col lg:flex-row items-stretch lg:items-center gap-2 lg:gap-0 max-w-6xl mx-auto border border-white/20"
          >
            {/* Search Place */}
            <div className="flex-[1.2] flex items-center gap-5 px-8 py-6 lg:py-8 hover:bg-gray-50 transition-all rounded-2xl group cursor-pointer border-b lg:border-b-0 lg:border-r border-gray-100 hover:border-gray-300">
              <div className="p-3.5 bg-blue-50 rounded-full group-hover:bg-blue-100 transition-colors border border-transparent group-hover:border-blue-200">
                <Search className="text-[#2563eb] w-5 h-5" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-black font-bold text-base mb-0.5">Search Place..</span>
                <span className="text-gray-400 text-xs font-medium">Insert Keyword..</span>
              </div>
            </div>

            {/* Destinations */}
            <div className="flex-1 flex items-center gap-5 px-8 py-6 lg:py-8 hover:bg-gray-50 transition-all rounded-2xl group cursor-pointer border-b lg:border-b-0 lg:border-r border-gray-100 hover:border-gray-300">
              <div className="p-3.5 bg-blue-50 rounded-full group-hover:bg-blue-100 transition-colors border border-transparent group-hover:border-blue-200">
                <MapPin className="text-[#2563eb] w-5 h-5" />
              </div>
              <div className="flex flex-col text-left flex-1">
                <span className="text-black font-bold text-base mb-0.5">Destinations..</span>
                <span className="text-gray-400 text-xs font-medium">Enter Destination..</span>
              </div>
              <ChevronDown className="text-gray-300 w-4 h-4" />
            </div>

            {/* Categories */}
            <div className="flex-1 flex items-center gap-5 px-8 py-6 lg:py-8 hover:bg-gray-50 transition-all rounded-2xl group cursor-pointer lg:border-r border-gray-100 hover:border-gray-300">
              <div className="p-3.5 bg-blue-50 rounded-full group-hover:bg-blue-100 transition-colors border border-transparent group-hover:border-blue-200">
                <List className="text-[#2563eb] w-5 h-5" />
              </div>
              <div className="flex flex-col text-left flex-1">
                <span className="text-black font-bold text-base mb-0.5">Categories..</span>
                <span className="text-gray-400 text-xs font-medium">Choose Categories..</span>
              </div>
              <ChevronDown className="text-gray-300 w-4 h-4" />
            </div>

            {/* Action Button */}
            <div className="lg:pl-8 p-3 lg:p-0 flex-shrink-0">
              <button className="w-full lg:w-auto bg-[#2563eb] hover:bg-blue-700 text-white font-bold text-sm tracking-[0.15em] px-12 py-6 rounded-xl transition-all hover:shadow-xl hover:translate-y-[-2px] active:translate-y-[0] uppercase">
                INQUIRY NOW
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
