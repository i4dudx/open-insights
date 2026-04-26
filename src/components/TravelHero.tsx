import { Search, MapPin, List, ChevronDown, Play, Star } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "./ui/button";

export const TravelHero = () => {
  return (
    <section className="relative min-h-[100vh] lg:min-h-[120vh] overflow-hidden flex flex-col -mt-24">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1506929113674-bf464010178c?auto=format&fit=crop&q=80&w=2000"
          alt="Tropical Island"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950/80 via-blue-950/60 to-blue-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-blue-950/40 to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 lg:pt-40 flex-grow">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 bg-blue-400/10 border border-blue-400/20 px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              <span className="text-blue-400 font-bold tracking-[0.2em] text-[10px] lg:text-xs uppercase">
                NEGÓCIOS DE VIAGENS E TURISMO
              </span>
            </div>
            
            <h1 className="text-5xl lg:text-8xl font-black text-white leading-[1] mb-8 tracking-tight">
              Sua Grande Viagem e <br /> Jornada <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-200 to-white">
                Começa Conosco !!
              </span>
            </h1>
            
            <p className="text-white/70 text-lg lg:text-xl mb-12 max-w-lg leading-relaxed font-medium">
              Desbloqueie experiências extraordinárias em todo o mundo. Curamos jornadas personalizadas que misturam luxo, aventura e imersão cultural.
            </p>
            
            <div className="flex flex-wrap gap-6 items-center">
              <div className="flex gap-4">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-10 py-8 text-lg font-extrabold transition-all hover:translate-y-[-4px] shadow-2xl shadow-blue-600/40">
                  Saiba Mais
                </Button>
                <Button variant="outline" className="border-white/30 text-white bg-white/5 hover:bg-white/10 rounded-full px-10 py-8 text-lg font-extrabold backdrop-blur-md transition-all hover:translate-y-[-4px]">
                  Reserve Sua Viagem
                </Button>
              </div>

              {/* Social Proof */}
              <div className="flex items-center gap-5 pt-4 lg:pt-0">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <img
                      key={i}
                      src={`https://i.pravatar.cc/150?u=traveler${i}`}
                      className="w-14 h-14 rounded-full border-[3px] border-blue-950 bg-blue-800 object-cover shadow-lg"
                      alt="User"
                    />
                  ))}
                  <div className="w-14 h-14 rounded-full border-[3px] border-blue-950 bg-blue-600 flex items-center justify-center text-white text-xs font-bold shadow-lg">
                    +2k
                  </div>
                </div>
                <div>
                  <p className="text-white font-extrabold text-base leading-tight">2.5K+ Clientes Felizes</p>
                  <div className="flex items-center gap-2">
                    <div className="flex text-yellow-400">
                      {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={16} fill="currentColor" strokeWidth={0} />)}
                    </div>
                    <span className="text-white/60 text-sm font-medium">Avaliações Positivas</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Central Visual Element (Three Images) - Positioned more carefully */}
      <div className="relative z-20 w-full max-w-6xl mx-auto px-6 mt-12 lg:-mt-20">
        <div className="flex items-end justify-center gap-6 lg:gap-12 translate-y-20 lg:translate-y-32">
          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, x: -50, rotate: -8 }}
            animate={{ opacity: 1, x: 0, rotate: -8 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="w-[20%] aspect-[3/4] rounded-[2rem] overflow-hidden border-4 border-white/20 shadow-2xl hidden md:block group"
          >
            <img
              src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800"
              alt="Kyoto Temple"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </motion.div>

          {/* Center Main Image */}
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative w-full md:w-[35%] aspect-[4/5] rounded-[3rem] overflow-hidden border-[10px] border-white shadow-[0_40px_80px_-15px_rgba(0,0,0,0.6)] group"
          >
            <img
              src="https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&q=80&w=1200"
              alt="Adventure Couple"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            <button className="absolute inset-0 m-auto w-24 h-24 bg-blue-600/90 backdrop-blur-sm rounded-full flex items-center justify-center text-white shadow-2xl transform transition-all hover:scale-110 hover:bg-blue-600 active:scale-95 group-hover:shadow-blue-600/50">
              <Play fill="white" size={36} className="ml-1" />
            </button>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 50, rotate: 8 }}
            animate={{ opacity: 1, x: 0, rotate: 8 }}
            transition={{ delay: 0.7, duration: 1 }}
            className="w-[20%] aspect-[3/4] rounded-[2rem] overflow-hidden border-4 border-white/20 shadow-2xl hidden md:block group"
          >
            <img
              src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=800"
              alt="Paris"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
