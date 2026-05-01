import { Play, Star } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "./ui/button";

export const TravelHero = () => {
  return (
    <section className="relative bg-background -mt-24 pt-24 pb-32 lg:pb-48 overflow-hidden">
      {/* Background Image (aerial tropical island) + Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?auto=format&fit=crop&q=80&w=2400"
          alt="Vista aérea de ilha tropical"
          className="w-full h-full object-cover"
        />
        {/* Dark navy gradient overlay to match the reference */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/85 via-[#020617]/55 to-[#020617]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#020617]/90 via-[#020617]/40 to-transparent" />
      </div>

      {/* Top: Headline + CTAs + Social proof */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-16 lg:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="w-8 h-px bg-blue-400" />
            <span className="text-blue-400 font-bold tracking-[0.25em] text-[10px] lg:text-xs uppercase">
              Negócios de Viagens e Turismo
            </span>
          </div>

          <h1 className="text-5xl lg:text-7xl xl:text-8xl font-serif text-white leading-[1.05] mb-8">
            Sua Grande Viagem & Jornada
            <br />
            Começa Conosco !!
          </h1>

          <p className="text-white/70 text-base lg:text-lg max-w-xl mb-10 leading-relaxed">
            Desbloqueie experiências extraordinárias em todo o mundo. Curamos jornadas
            personalizadas que misturam luxo, aventura e imersão cultural.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <Button className="bg-[#2563eb] hover:bg-blue-700 text-white rounded-full px-8 py-6 text-sm font-bold tracking-[0.15em] uppercase shadow-2xl shadow-blue-600/40 transition-all hover:translate-y-[-2px]">
              Saiba Mais
            </Button>
            <Button
              variant="outline"
              className="border-white/30 text-white bg-white/5 hover:bg-white/10 rounded-full px-8 py-6 text-sm font-bold tracking-[0.15em] uppercase backdrop-blur-md transition-all hover:translate-y-[-2px]"
            >
              Reserve Sua Viagem
            </Button>

            {/* Social proof */}
            <div className="flex items-center gap-4 ml-0 sm:ml-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://i.pravatar.cc/150?u=traveler${i}`}
                    className="w-11 h-11 rounded-full border-2 border-[#020617] object-cover"
                    alt="Cliente"
                  />
                ))}
                <div className="w-11 h-11 rounded-full border-2 border-[#020617] bg-[#2563eb] flex items-center justify-center text-white text-[10px] font-bold">
                  +2k
                </div>
              </div>
              <div>
                <p className="text-white font-bold text-sm leading-tight">
                  2.5K+ <span className="text-white/70 font-medium">Clientes Felizes</span>
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <div className="flex text-yellow-400">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={12} fill="currentColor" strokeWidth={0} />
                    ))}
                  </div>
                  <span className="text-white/60 text-xs">Avaliações Positivas</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Pills + Stats Bar combined (overlapping layout) */}
      <div className="relative max-w-6xl mx-auto px-6 mt-20 lg:mt-28">
        {/* Three pill-shaped images */}
        <div className="relative z-30 flex items-end justify-center gap-3 md:gap-6 lg:gap-8 pb-0">
          {/* Left pill */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.9 }}
            className="hidden sm:block w-[26%] aspect-[3/5] rounded-t-full rounded-b-full overflow-hidden shadow-2xl border-4 border-white/10"
          >
            <img
              src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800"
              alt="Templo no Japão"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Center pill (taller, extends above and below) */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.9 }}
            className="relative w-[58%] sm:w-[36%] aspect-[3/5.2] rounded-t-full rounded-b-full overflow-hidden shadow-[0_30px_70px_-15px_rgba(0,0,0,0.7)] border-4 border-white/20 -mt-12 lg:-mt-20 mb-[-80px] lg:mb-[-120px]"
          >
            <img
              src="https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&q=80&w=1200"
              alt="Casal viajando"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            <button className="absolute inset-0 m-auto w-20 h-20 bg-white/95 hover:bg-white rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-110 active:scale-95">
              <Play fill="#2563eb" size={28} className="ml-1 text-[#2563eb]" strokeWidth={0} />
            </button>
          </motion.div>

          {/* Right pill */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.9 }}
            className="hidden sm:block w-[26%] aspect-[3/5] rounded-t-full rounded-b-full overflow-hidden shadow-2xl border-4 border-white/10"
          >
            <img
              src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=800"
              alt="Torre Eiffel em Paris"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        {/* Stats Bar (Best Experiences / Affordable Price) - sits behind/under the center pill */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="relative z-20 -mt-8 lg:-mt-12 bg-[#2563eb] rounded-3xl px-8 py-10 lg:px-16 lg:py-14 grid grid-cols-1 md:grid-cols-2 gap-10 shadow-[0_30px_60px_-15px_rgba(37,99,235,0.5)]"
        >
          {/* Item 1 */}
          <div className="flex items-center gap-6">
            <div className="text-white text-5xl lg:text-6xl font-serif font-bold leading-none shrink-0">
              90%
            </div>
            <div className="border-l border-white/30 pl-6">
              <h3 className="text-white text-lg lg:text-xl font-bold mb-2">
                Melhores Experiências
              </h3>
              <p className="text-white/80 text-sm leading-relaxed">
                Roteiros cuidadosamente selecionados para criar memórias inesquecíveis em
                cada destino visitado.
              </p>
            </div>
          </div>

          {/* Divider for desktop */}
          <div className="flex items-center gap-6 md:border-l md:border-white/20 md:pl-10">
            <div className="text-white text-5xl lg:text-6xl font-serif font-bold leading-none shrink-0">
              95%
            </div>
            <div className="border-l border-white/30 pl-6">
              <h3 className="text-white text-lg lg:text-xl font-bold mb-2">
                Preço Acessível
              </h3>
              <p className="text-white/80 text-sm leading-relaxed">
                Oferecemos o melhor custo-benefício do mercado, com pacotes que cabem no
                seu bolso e superam expectativas.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
