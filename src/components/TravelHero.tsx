import { Play, Star } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "./ui/button";
import { AnimatedCounter } from "./AnimatedCounter";
import heroNoronha from "@/assets/hero-noronha.jpg";
import fozDoIguacu from "@/assets/foz-do-iguacu.png";
import heroCenterBeach from "@/assets/hero-center-beach.jpg";
import serraDaCapivara from "@/assets/serra-da-capivara.png";

export const TravelHero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.15]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);

  return (
    <section ref={sectionRef} className="relative bg-background pt-32 pb-32 lg:pt-48 lg:pb-48 overflow-hidden">
      {/* Background Image (Fernando de Noronha) + Overlays - Parallax */}
      <div className="absolute inset-0 z-0">
        <motion.img
          style={{ y: bgY, scale: bgScale }}
          src={heroNoronha}
          alt="Fernando de Noronha - Morro Dois Irmãos"
          className="w-full h-full object-cover will-change-transform"
        />
        {/* Deep blue gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/55 to-primary" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/40 to-transparent" />

        {/* Soft sun glow */}
        <div className="absolute top-10 right-16 w-40 h-40 rounded-full bg-yellow-200/40 blur-3xl animate-sun pointer-events-none" />
        {/* Drifting clouds */}
        <div className="absolute top-20 left-0 right-0 h-24 opacity-30 pointer-events-none animate-drift">
          <div className="absolute left-[10%] top-2 w-40 h-10 rounded-full bg-white/60 blur-2xl" />
          <div className="absolute left-[55%] top-6 w-56 h-12 rounded-full bg-white/50 blur-2xl" />
        </div>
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

          <h1 className="text-5xl lg:text-7xl xl:text-8xl font-serif text-white leading-[1.05] mb-8">
            Experiência de Viagens
            <br />
            Memoráveis desde 1993
          </h1>

          <p className="text-white/70 text-base lg:text-lg max-w-xl mb-10 leading-relaxed">
            Fundada por especialistas dedicados à arte de viajar, a Paradise Turismo conecta você às melhores experiências do Nordeste, do Brasil e do Mundo com segurança e tradição.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <Button 
              onClick={() => window.open("https://wa.me/5581982296400?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20as%20viagens.", "_blank")}
              className="btn-shine bg-secondary hover:bg-secondary/90 text-white rounded-full px-8 py-6 text-sm font-bold tracking-[0.15em] uppercase shadow-2xl shadow-secondary/40 transition-all hover:-translate-y-0.5 hover:scale-[1.03]"
            >
              Saiba Mais
            </Button>
            <Button
              variant="outline"
              onClick={() => window.open("https://wa.me/5581982296400?text=Olá!%20Gostaria%20de%20reservar%20uma%20viagem.", "_blank")}
              className="btn-shine border-white/30 text-white bg-white/5 hover:bg-white/10 rounded-full px-8 py-6 text-sm font-bold tracking-[0.15em] uppercase backdrop-blur-md transition-all hover:-translate-y-0.5 hover:scale-[1.03]"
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
                <div className="w-11 h-11 rounded-full border-2 border-primary bg-secondary flex items-center justify-center text-white text-[10px] font-bold">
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
              src={fozDoIguacu}
              alt="Foz do Iguaçu"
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
              src={heroCenterBeach}
              alt="Praia paradisíaca com águas cristalinas"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            {/* Play button removed */}
          </motion.div>

          {/* Right pill */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.9 }}
            className="hidden sm:block w-[26%] aspect-[3/5] rounded-t-full rounded-b-full overflow-hidden shadow-2xl border-4 border-white/10"
          >
            <img
              src={serraDaCapivara}
              alt="Serra da Capivara"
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
              <AnimatedCounter to={90} suffix="%" />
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
              <AnimatedCounter to={95} suffix="%" />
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
