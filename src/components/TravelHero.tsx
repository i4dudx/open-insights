import { Play, Star } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "./ui/button";
import heroNoronha from "@/assets/hero-noronha.jpg";

export const TravelHero = () => {
  return (
    <section className="relative bg-background pt-32 pb-32 lg:pt-48 lg:pb-48 overflow-hidden h-screen">
      {/* Background Image (Fernando de Noronha) + Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroNoronha}
          alt="Fernando de Noronha - Morro Dois Irmãos"
          className="w-full h-full object-cover"
        />
        {/* Progressive Gradient Overlay: dark on bottom and left, transparent on right/center */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent" />
      </div>

      {/* Top: Headline + CTAs + Social proof */}
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 mb-6">
            <span className="w-8 h-px bg-secondary" />
            <span className="text-secondary font-bold tracking-[0.25em] text-[10px] lg:text-xs uppercase">
              Paradise Turismo — 33 Anos de Excelência
            </span>
          </div>

          <h1 className="text-5xl lg:text-7xl xl:text-8xl font-serif text-white leading-[1.15] mb-8">
            Experiências de Viagem
            <br />
            Memoráveis desde <span className="font-bold border-b-2 border-secondary/50">1993</span>
          </h1>

          <p className="text-white/70 text-base lg:text-lg max-w-xl mb-10 leading-relaxed">
            Fundada por especialistas dedicados à arte de viajar, a Paradise Turismo conecta você às melhores experiências do Nordeste e do mundo com segurança e tradição.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <Button 
              onClick={() => window.open("https://wa.me/5581982296400?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20as%20viagens.", "_blank")}
              className="bg-gradient-to-r from-secondary to-orange-600 hover:from-orange-600 hover:to-secondary text-white rounded-full px-8 py-6 text-sm font-bold tracking-[0.15em] uppercase shadow-2xl shadow-secondary/30 transition-all hover:translate-y-[-2px] border-none"
            >
              Saiba Mais
            </Button>
            <Button
              variant="outline"
              onClick={() => window.open("https://wa.me/5581982296400?text=Olá!%20Gostaria%20de%20reservar%20uma%20viagem.", "_blank")}
              className="border-white/50 text-white bg-white/10 hover:bg-white/20 rounded-full px-8 py-6 text-sm font-bold tracking-[0.15em] uppercase backdrop-blur-md transition-all hover:translate-y-[-2px]"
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
                    className="w-11 h-11 rounded-full border-2 border-white object-cover shadow-sm"
                    alt="Cliente"
                  />
                ))}
                <div className="w-11 h-11 rounded-full border-2 border-white bg-secondary flex items-center justify-center text-white text-[10px] font-bold shadow-sm">
                  +2k
                </div>
              </div>
              <div>
                <p className="text-white font-bold text-xs lg:text-sm leading-tight">
                  2.5K+ <span className="text-white/80 font-normal">Clientes Felizes</span>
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
              src="https://images.unsplash.com/photo-1516912481808-3406841bd33c?auto=format&fit=crop&q=80&w=800"
              alt="Lençóis Maranhenses"
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Center pill (taller, extends above and below) */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.9 }}
            className="relative w-[58%] sm:w-[36%] aspect-[3/5.2] rounded-t-full rounded-b-full overflow-hidden shadow-[0_30px_70px_-15px_rgba(0,0,0,0.7)] border-4 border-white/20 -mt-12 lg:-mt-20"
          >
            <img
              src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=1200"
              alt="Dunas de Jericoacoara"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            <button className="absolute inset-0 m-auto w-20 h-20 bg-white/95 hover:bg-white rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-110 active:scale-95">
              <Play fill="hsl(var(--primary))" size={28} className="ml-1 text-primary" strokeWidth={0} />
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
              src="https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&q=80&w=800"
              alt="Rio de Janeiro"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        {/* Stats Bar (Best Experiences / Affordable Price) - sits behind/under the center pill */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="relative z-20 -mt-8 lg:-mt-12 bg-primary rounded-3xl px-8 py-10 lg:px-16 lg:py-14 grid grid-cols-1 md:grid-cols-2 gap-10 shadow-[0_30px_60px_-15px_rgba(30,58,138,0.5)]"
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
