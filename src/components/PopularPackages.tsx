import { MapPin, Users, Clock, Phone, ArrowRight, Star, Lock } from "lucide-react";
import gallerySaoJoao from "@/assets/gallery-sao-joao.jpg";
import galleryGaranhuns from "@/assets/gallery-garanhuns.jpg";
import galleryTriunfo from "@/assets/gallery-triunfo.jpg";
import fozIguacuCover from "@/assets/foz-iguacu-cover.png";
import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const packages = [
  {
    id: 1,
    country: "Campina Grande, PB",
    image: gallerySaoJoao,
    title: "São João na Paraíba Ano VIII",
    pax: 40,
    time: "5 Dias",
    price: 1970,
    slug: "sao-joao-paraiba"
  },
  {
    id: 4,
    country: "Foz do Iguaçu, PR",
    image: fozIguacuCover,
    title: "Foz do Iguaçu (Aérea)",
    pax: 40,
    time: "5 Dias",
    price: 2999,
    slug: "foz-do-iguacu"
  },
  {
    id: 2,
    country: "Garanhuns, PE",
    image: galleryGaranhuns,
    title: "Festival de Inverno de Garanhuns + Castelos de Pesqueira",
    pax: 44,
    time: "2 Dias",
    price: 480,
    slug: "festival-inverno-garanhuns"
  },
];

export const PopularPackages = () => {
  return (
    <section id="packages" className="bg-background py-24 px-6 lg:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-foreground text-5xl md:text-6xl font-serif mb-6"
          >
            Oferecendo os Melhores Destinos
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed"
          >
            Planeje sua próxima aventura conosco e descubra destinos incríveis ao redor do mundo com o melhor conforto e segurança.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {packages.map((pkg, index) => {
            const isAvailable = pkg.slug === "sao-joao-paraiba" || pkg.slug === "foz-do-iguacu";
            
            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={isAvailable ? { y: -10 } : {}}
                className={cn(
                  "group rounded-2xl overflow-hidden shadow-xl bg-white card-premium",
                  !isAvailable && "cursor-default"
                )}
              >
                {/* Image Header */}
                <div className="relative h-64 overflow-hidden">
                  <motion.img 
                    whileHover={isAvailable ? { scale: 1.1 } : {}}
                    transition={{ duration: 0.6 }}
                    src={pkg.image} 
                    alt={pkg.title}
                    className={cn(
                      "w-full h-full object-cover transition-all duration-500",
                      !isAvailable && "grayscale brightness-[0.3]"
                    )}
                  />
                  
                  {isAvailable ? (
                    <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md border border-white/30 rounded-full px-4 py-1.5 flex items-center gap-2">
                      <MapPin size={14} className="text-white" />
                      <span className="text-white text-xs font-bold uppercase tracking-wider">{pkg.country}</span>
                    </div>
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        className="bg-white/10 backdrop-blur-md p-4 rounded-full mb-4 border border-white/20"
                      >
                        <Lock className="text-white w-8 h-8" />
                      </motion.div>
                      <h4 className="text-white font-bold text-lg mb-2">Novo destino chegando!</h4>
                      <p className="text-white/70 text-sm leading-relaxed">
                        Aguarde, em breve divulgaremos todas as informações deste roteiro.
                      </p>
                    </div>
                  )}
                </div>

                {/* Body */}
                <div className={cn(
                  "bg-white p-8 pt-10 relative",
                  !isAvailable && "opacity-50 pointer-events-none"
                )}>
                  {/* Rating Badge */}
                  <div className="absolute -top-6 right-8 bg-paradise-green rounded-full px-4 py-2 flex items-center gap-1 shadow-lg">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={12} fill="white" className="text-white" />
                    ))}
                  </div>

                  <h3 className="text-primary-dark text-xl font-bold mb-6 group-hover:text-primary transition-colors line-clamp-2">
                    {pkg.title}
                  </h3>

                  <div className="flex items-center gap-6 mb-8 text-slate-500">
                    <div className="flex items-center gap-2">
                      <Users size={18} className="text-paradise-green" />
                      <span className="text-sm">Pessoas: {pkg.pax}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={18} className="text-paradise-green" />
                      <span className="text-sm">Duração: {pkg.time}</span>
                    </div>
                  </div>

                  <div className="h-px bg-slate-100 w-full mb-6" />

                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      {isAvailable ? (
                        <>
                          <span className="text-slate-400 text-xs uppercase font-bold tracking-widest">A partir de:</span>
                          <span className="text-secondary text-2xl font-bold">R${pkg.price.toLocaleString('pt-BR')},00</span>
                        </>
                      ) : (
                        <span className="text-slate-400 text-xs uppercase font-bold tracking-widest italic">Preço em breve</span>
                      )}
                    </div>
                    {isAvailable && (
                      <Link 
                        to={`/expedicao/${pkg.slug}`}
                        className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-wider hover:gap-3 transition-all group/btn"
                      >
                        RESERVE AGORA <ArrowRight size={16} className="text-secondary group-hover/btn:translate-x-1 transition-transform" />
                      </Link>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-2 border-dashed border-primary/20 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-center gap-8 bg-white/50 backdrop-blur-sm"
        >
          <span className="text-foreground text-xl font-serif">Não encontrou o destino ideal?</span>
          
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Button 
              onClick={() => window.open("https://wa.me/5581982296400?text=Olá!%20Gostaria%20de%20tirar%20algumas%20dúvidas.", "_blank")}
              className="btn-shine bg-white hover:bg-slate-100 text-primary-dark font-bold px-8 py-6 rounded-md flex items-center gap-3 shadow-xl border border-border transition-transform hover:-translate-y-0.5"
            >
              <Phone size={20} className="fill-secondary text-secondary" />
              81- 982296400
            </Button>
            
            <span className="text-foreground/30 font-bold">OU</span>
            
            <Link to="/destinos">
              <Button className="btn-shine bg-secondary hover:bg-secondary/90 text-white font-bold px-8 py-6 rounded-md shadow-xl uppercase tracking-wider transition-transform hover:-translate-y-0.5 hover:scale-[1.03]">
                MAIS DESTINOS
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
