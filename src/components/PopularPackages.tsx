import { MapPin, Users, Clock, Phone, ArrowRight, Star } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "./ui/button";

const packages = [
  {
    id: 1,
    country: "Switzerland",
    image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&q=80&w=800",
    title: "Hiking & Trekking To The Alps Mountains",
    pax: 12,
    time: "7 Days",
    price: 1250,
  },
  {
    id: 2,
    country: "Indonesia",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800",
    title: "Explore The Tropical Paradise Of Bali",
    pax: 10,
    time: "5 Days",
    price: 850,
  },
  {
    id: 3,
    country: "Vietnam",
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=800",
    title: "Discover The Natural Beauty Of Halong Bay",
    pax: 15,
    time: "6 Days",
    price: 980,
  },
];

export const PopularPackages = () => {
  return (
    <section className="bg-[#020617] py-24 px-6 lg:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-white text-5xl md:text-6xl font-serif mb-6"
          >
            Offering Best Packages
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/60 max-w-2xl mx-auto text-lg leading-relaxed"
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group rounded-2xl overflow-hidden shadow-2xl transition-all duration-300"
            >
              {/* Image Header */}
              <div className="relative h-64 overflow-hidden">
                <motion.img 
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  src={pkg.image} 
                  alt={pkg.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md border border-white/30 rounded-full px-4 py-1.5 flex items-center gap-2">
                  <MapPin size={14} className="text-white" />
                  <span className="text-white text-xs font-bold uppercase tracking-wider">{pkg.country}</span>
                </div>
              </div>

              {/* Body */}
              <div className="bg-white p-8 pt-10 relative">
                {/* Rating Badge */}
                <div className="absolute -top-6 right-8 bg-blue-500 rounded-full px-4 py-2 flex items-center gap-1 shadow-lg">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={12} fill="white" className="text-white" />
                  ))}
                </div>

                <h3 className="text-blue-950 text-xl font-bold mb-6 group-hover:text-blue-600 transition-colors">
                  {pkg.title}
                </h3>

                <div className="flex items-center gap-6 mb-8 text-slate-500">
                  <div className="flex items-center gap-2">
                    <Users size={18} className="text-blue-500" />
                    <span className="text-sm">Pax: {pkg.pax}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={18} className="text-blue-500" />
                    <span className="text-sm">Time: {pkg.time}</span>
                  </div>
                </div>

                <div className="h-px bg-slate-100 w-full mb-6" />

                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-slate-400 text-xs uppercase font-bold tracking-widest">From:</span>
                    <span className="text-blue-600 text-2xl font-bold">${pkg.price}</span>
                  </div>
                  <a 
                    href="#" 
                    className="flex items-center gap-2 text-blue-600 font-bold text-sm uppercase tracking-wider hover:gap-3 transition-all group/btn"
                  >
                    BOOK NOW <ArrowRight size={16} className="text-blue-500 group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-2 border-dashed border-white/20 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-center gap-8"
        >
          <span className="text-white text-xl font-serif">Didn't Find Any Packages?</span>
          
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Button className="bg-white hover:bg-slate-100 text-blue-950 font-bold px-8 py-6 rounded-md flex items-center gap-3 shadow-xl">
              <Phone size={20} className="fill-blue-500 text-blue-500" />
              +254-890-0055
            </Button>
            
            <span className="text-white/40 font-bold">OR</span>
            
            <Button className="bg-blue-500 hover:bg-blue-600 text-white font-bold px-8 py-6 rounded-md shadow-xl uppercase tracking-wider">
              MORE PACKAGES
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
