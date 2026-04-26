import { Search, MapPin, List, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

export const TravelHero = () => {
  return (
    <section className="relative bg-[#020617] pt-10 pb-10 px-4 md:px-6 lg:px-8">
      {/* Cobalt Blue Container */}
      <div className="relative max-w-7xl mx-auto bg-[#2563eb] rounded-[3.5rem] overflow-hidden min-h-[500px] flex flex-col items-center justify-center px-6 py-20">
        {/* Dotted Map Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
            backgroundSize: '30px 30px',
          }}
        />
        
        {/* Subtle World Map Silhouette */}
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none bg-center bg-no-repeat bg-contain" 
          style={{ 
            backgroundImage: "url('https://www.transparenttextures.com/patterns/world-map.png')",
            mixBlendMode: 'overlay'
          }} 
        />

        {/* Content */}
        <div className="relative z-10 text-center max-w-4xl px-4">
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
      </div>
    </section>
  );
};

