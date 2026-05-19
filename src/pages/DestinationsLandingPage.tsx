import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Logo } from "@/components/Logo";
import destinosHero from "@/assets/destinos-hero.png";
import { Footer } from "@/components/Footer";
import { destinationsData } from "@/data/destinationsData";
import { Lock, Menu, X } from "lucide-react";
import { useState, useMemo } from "react";
import { SEO } from "@/components/SEO";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const DestinationsLandingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const destinations = useMemo(() => destinationsData.map(dest => ({
    name: dest.title,
    subtitle: dest.date,
    image: dest.heroImage,
    slug: dest.slug,
    isAvailable: dest.slug === "sao-joao-paraiba" || dest.slug === "foz-do-iguacu"
  })), []);

  return (
    <div className="min-h-screen bg-white font-sans text-[#1A1A1A]">
      <SEO 
        title="Destinos" 
        description="Explore os melhores destinos do Nordeste: São João, Maragogi, Foz do Iguaçu, Serra da Capivara e mais com a Paradise Turismo."
      />
      <nav className="fixed top-0 left-0 right-0 z-[100] bg-white/95 backdrop-blur-md border-b border-gray-100 px-6 py-4 lg:px-12 lg:py-6">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between">
          <div className="hidden lg:flex items-center gap-12 text-sm font-medium uppercase tracking-widest text-gray-600">
            <Link to="/" className="hover:text-[#FF7F50] transition-colors">Início</Link>
            <Link to="/destinos" className="hover:text-[#FF7F50] transition-colors">Destinos</Link>
          </div>
          
          <div className="scale-75 lg:scale-100">
            <Logo />
          </div>

          <div className="hidden lg:flex items-center gap-12 text-sm font-medium uppercase tracking-widest text-gray-600">
            <Link to="/about" className="hover:text-[#FF7F50] transition-colors">Sobre</Link>
            <Link to="/blog" className="hover:text-[#FF7F50] transition-colors">Blog</Link>
            <Link to="/contato" className="hover:text-[#FF7F50] transition-colors">Contato</Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-2 text-gray-600"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation Overlay */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-xl p-8 lg:hidden"
          >
            <div className="flex flex-col gap-6 text-center text-sm font-bold uppercase tracking-[0.2em]">
              <Link to="/" className="text-gray-800 hover:text-[#FF7F50]" onClick={() => setIsMenuOpen(false)}>Início</Link>
              <Link to="/destinos" className="text-[#FF7F50]" onClick={() => setIsMenuOpen(false)}>Destinos</Link>
              <Link to="/about" className="text-gray-800 hover:text-[#FF7F50]" onClick={() => setIsMenuOpen(false)}>Sobre</Link>
              <Link to="/blog" className="text-gray-800 hover:text-[#FF7F50]" onClick={() => setIsMenuOpen(false)}>Blog</Link>
              <Link to="/contato" className="text-gray-800 hover:text-[#FF7F50]" onClick={() => setIsMenuOpen(false)}>Contato</Link>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Hero Banner */}
      <section className="relative h-[85vh] w-full overflow-hidden pt-20 lg:pt-0">
        <img
          src={destinosHero}
          alt="Avião sobre ilha tropical"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 h-full flex flex-col items-start justify-center text-left px-12 lg:px-24 max-w-[1400px] mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif text-white mb-4"
          >
            Paradise Turismo
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base md:text-lg text-white font-light mb-8 tracking-wide"
          >
            O melhor guia para os destinos mais exclusivos do Nordeste
          </motion.p>
          <Button 
            onClick={() => window.open("https://wa.me/5581982296400?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20as%20expedições%20exclusivas%20da%20Paradise%20Turismo.", "_blank")}
            className="bg-[#FF7F50] hover:bg-[#FF6347] text-white rounded-md px-8 py-6 text-xs font-bold tracking-[0.2em] uppercase shadow-xl"
          >
            SAIBA MAIS
          </Button>
        </div>
      </section>

      {/* Destinations Gallery */}
      <section className="max-w-[1400px] mx-auto px-6 py-20 overflow-visible relative group/section">
        <Carousel
          opts={{
            align: "start",
            loop: false,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-6">
            {destinations.map((dest, idx) => (
              <CarouselItem key={idx} className="pl-6 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex flex-col items-center text-center group"
                >
                  <div className="w-full flex flex-col items-center">
                    {dest.isAvailable ? (
                      <Link to={`/destinos/${dest.slug}`} className="w-full">
                        <div className="w-full aspect-[3/4] rounded-[2rem] overflow-hidden mb-4 shadow-lg">
                          <img
                            src={dest.image}
                            alt={dest.name}
                            className="w-full h-full object-cover transition-transform group-hover:scale-110 duration-500"
                          />
                        </div>
                        <h3 className="text-sm font-bold text-[#FF7F50] mb-1 group-hover:text-[#FF6347] transition-colors line-clamp-2 px-4">
                          {dest.name}
                        </h3>
                        <p className="text-[11px] text-gray-500 leading-snug whitespace-pre-line">
                          {dest.subtitle}
                        </p>
                      </Link>
                    ) : (
                      <div className="w-full opacity-75 grayscale cursor-default">
                        <div className="w-full aspect-[3/4] rounded-[2rem] overflow-hidden mb-4 shadow-lg relative bg-black/40">
                          <img
                            src={dest.image}
                            alt={dest.name}
                            className="w-full h-full object-cover mix-blend-overlay"
                          />
                          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-white text-center">
                            <Lock className="w-8 h-8 mb-3 opacity-90" />
                            <p className="text-xs font-bold leading-tight mb-2">
                              Novo destino chegando!
                            </p>
                            <p className="text-[10px] leading-tight opacity-90 font-light">
                              Aguarde, em breve divulgaremos todas as informações deste roteiro.
                            </p>
                          </div>
                        </div>
                        <h3 className="text-sm font-bold text-gray-400 mb-1 line-clamp-2 px-4">
                          {dest.name}
                        </h3>
                        <p className="text-[11px] text-gray-400 leading-snug">
                          Em breve
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              </CarouselItem>
            ))}
          </CarouselContent>
          
          {/* Scroll Buttons */}
          <div className="hidden md:block">
            <CarouselPrevious className="absolute -left-12 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full border border-gray-100 bg-white/80 hover:bg-white text-[#FF7F50] shadow-lg opacity-0 group-hover/section:opacity-100 transition-opacity" />
            <CarouselNext className="absolute -right-12 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full border border-gray-100 bg-white/80 hover:bg-white text-[#FF7F50] shadow-lg opacity-0 group-hover/section:opacity-100 transition-opacity" />
          </div>
        </Carousel>
      </section>

      {/* Info Section */}
      <section className="max-w-[1400px] mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16">
        {/* LEFT — Image collage with stat */}
        <div className="space-y-6">
          <div className="rounded-[2rem] overflow-hidden shadow-xl aspect-[16/10]">
            <img
              src="https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?auto=format&fit=crop&q=80&w=1200"
              alt="Lagoa tropical"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex items-baseline gap-3 px-2">
            <span className="text-4xl md:text-5xl font-bold text-[#5BC0BE]">+10.000</span>
            <span className="text-sm text-[#FF7F50] font-medium">passageiros satisfeitos</span>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="rounded-[2rem] overflow-hidden shadow-xl aspect-square">
              <img
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=600"
                alt="Montanhas e lago"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-6">
              <div className="rounded-[2rem] overflow-hidden shadow-xl aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&q=80&w=600"
                  alt="Casal viajando"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-[2rem] overflow-hidden shadow-xl aspect-[4/3]">
                <img
                  src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=600"
                  alt="Praia"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — Text */}
        <div className="space-y-6">
          <p className="text-sm font-bold text-[#5BC0BE] uppercase tracking-wider">
            Paradise Turismo
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] leading-tight">
            Planeje suas próximas aventuras com a Paradise Turismo!
          </h2>
          <div className="w-full h-px bg-gray-200" />

          <p className="text-gray-600 leading-relaxed text-sm">
            Descubra não apenas nossas incríveis excursões regionais, mas também eventos imperdíveis como o São João na Paraíba, o Festival de Inverno de Garanhuns, e destinos encantadores como Triunfo e São Miguel do Gostoso.
          </p>

          <p className="text-gray-600 leading-relaxed text-sm">
            Nossos roteiros vão muito além, abrangendo experiências nacionais e internacionais que vão te surpreender!
          </p>

          <p className="text-gray-600 leading-relaxed text-sm">
            Na Paradise, somos especialistas em criar experiências autênticas e roteiros exclusivos.
          </p>

          <div className="space-y-4">
            <h3 className="text-base font-bold text-[#1A1A1A]">
              Diversidade Cultural e Natureza Exuberante
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm">
              Exploramos a rica Diversidade Cultural e a Natureza Exuberante do Nordeste brasileiro, além de realizar viagens incríveis pelo Brasil e pelo mundo.
            </p>
            <p className="text-gray-600 leading-relaxed text-sm">
              Viajar com a Paradise é embarcar em uma jornada repleta de descobertas fascinantes e paisagens de tirar o fôlego.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-base font-bold text-[#1A1A1A]">
              Compromisso com a Qualidade e Hospitalidade
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm">
              Nosso compromisso é com a Qualidade e a Hospitalidade.
            </p>
            <p className="text-gray-600 leading-relaxed text-sm">
              Selecionamos cuidadosamente nossos roteiros para garantir o máximo de conforto e autenticidade. Com guias especializados e parcerias com os melhores estabelecimentos, preparamos cada detalhe para superar todas as suas expectativas.
            </p>
          </div>

          <p className="text-[#5BC0BE] font-bold text-lg italic">
            Sejam todos bem-vindos à Paradise Turismo e Eventos! Vamos juntos criar memórias inesquecíveis!
          </p>

          <div className="flex justify-center pt-4">
            <Button 
              onClick={() => window.open("https://wa.me/5581982296400?text=Olá!%20Gostaria%20de%20saber%20mais%20sobre%20o%20planejamento%20de%20expedições%20com%20a%20Paradise%20Turismo.", "_blank")}
              className="bg-[#FF7F50] hover:bg-[#FF6347] text-white rounded-md px-8 py-6 text-xs font-bold tracking-[0.2em] uppercase shadow-lg"
            >
              Saiba Mais
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DestinationsLandingPage;