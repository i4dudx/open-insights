import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Logo } from "@/components/Logo";
import { Footer } from "@/components/Footer";
import { destinationsData } from "@/data/destinationsData";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

const DestinationsLandingPage = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const destinations = destinationsData.map(dest => ({
    name: dest.title,
    subtitle: dest.date,
    image: dest.heroImage,
    slug: dest.slug
  }));

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-[#1A1A1A]">
      {/* Navigation */}
      <nav className="flex items-center justify-center py-6 px-12 border-b border-gray-100">
        <div className="flex items-center gap-12 text-sm font-medium uppercase tracking-widest text-gray-600">
          <Link to="/" className="hover:text-[#FF7F50] transition-colors">Home</Link>
          <Link to="/destinos" className="hover:text-[#FF7F50] transition-colors">Destinos</Link>
          <div className="mx-4 scale-75">
            <Logo />
          </div>
          <Link to="/about" className="hover:text-[#FF7F50] transition-colors">About</Link>
          <Link to="/blog" className="hover:text-[#FF7F50] transition-colors">Blog</Link>
          <Link to="/contato" className="hover:text-[#FF7F50] transition-colors">Contact</Link>
        </div>
      </nav>

      {/* Hero Banner */}
      <section className="relative h-[85vh] w-full overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1436491865332-7a61a109c0f2?auto=format&fit=crop&q=80&w=2000"
          alt="Avião sobre litoral tropical"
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
          <Button className="bg-[#FF7F50] hover:bg-[#FF6347] text-white rounded-md px-8 py-6 text-xs font-bold tracking-[0.2em] uppercase shadow-xl">
            SAIBA MAIS
          </Button>
        </div>
      </section>

      {/* Destinations Gallery */}
      <section className="max-w-[1400px] mx-auto px-6 py-20 overflow-hidden relative group/section">
        <div className="flex gap-6 overflow-x-auto pb-8 snap-x no-scrollbar" ref={scrollRef}>
          {destinations.map((dest, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex-none w-[280px] sm:w-[320px] lg:w-[calc(20%-20px)] flex flex-col items-center text-center group snap-start"
            >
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
            </motion.div>
          ))}
        </div>
        
        {/* Scroll Buttons */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-2 top-[40%] -translate-y-1/2 z-20 bg-white/80 hover:bg-white p-3 rounded-full shadow-lg transition-all opacity-0 group-hover/section:opacity-100 hidden md:flex items-center justify-center border border-gray-100"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-6 h-6 text-[#FF7F50]" />
        </button>
        <button
          onClick={() => scroll("right")}
          className="absolute right-2 top-[40%] -translate-y-1/2 z-20 bg-white/80 hover:bg-white p-3 rounded-full shadow-lg transition-all opacity-0 group-hover/section:opacity-100 hidden md:flex items-center justify-center border border-gray-100"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-6 h-6 text-[#FF7F50]" />
        </button>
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
            Planeje sua próxima expedição para o Nordeste e além...
          </h2>
          <div className="w-full h-px bg-gray-200" />

          <p className="text-gray-600 leading-relaxed text-sm">
            Planeje suas próximas férias com a Paradise e explore o São João na Paraíba, 
            o Festival de Inverno de Garanhuns, Triunfo, Areia, São Miguel do Gostoso e muito mais:{" "}
            <strong>Sua agência especializada em experiências autênticas e roteiros exclusivos.</strong>
          </p>

          <div className="space-y-2">
            <h3 className="text-base font-bold text-[#1A1A1A]">
              Uma Diversidade Cultural e Natureza Exuberante
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm">
              O Nordeste brasileiro oferece um mundo de possibilidades. É uma vitrine de biodiversidade, 
              culturas vibrantes e maravilhas naturais. Viajar com a Paradise é uma experiência repleta 
              de descobertas fascinantes e paisagens apaixonantes.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-base font-bold text-[#1A1A1A]">
              Compromisso com a Qualidade e Hospitalidade
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm">
              Nossos roteiros são cuidadosamente selecionados para oferecer o melhor em conforto e 
              autenticidade. Com guias especialistas e parcerias com os melhores estabelecimentos, 
              preparamos cada detalhe para superar suas expectativas.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-base font-bold text-[#1A1A1A]">Estatísticas Chave</h3>
            <ul className="space-y-2 text-sm text-gray-700 pl-5 list-disc">
              <li>+ 500 Expedições realizadas</li>
              <li>+ 10.000 Passageiros satisfeitos</li>
              <li>+ 50 Destinos exclusivos no Nordeste</li>
            </ul>
          </div>

          <div className="flex justify-center pt-4">
            <Button className="bg-[#FF7F50] hover:bg-[#FF6347] text-white rounded-md px-8 py-6 text-xs font-bold tracking-[0.2em] uppercase shadow-lg">
              Saiba Mais
            </Button>
          </div>
        </div>
      </section>

      {/* Pre-footer CTA Section */}
      <section className="relative bg-gradient-to-r from-[#7DD3D8] to-[#5BC0BE] py-24 px-6 overflow-hidden">
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10">
          <div className="max-w-2xl space-y-6 text-center lg:text-left">
            <h2 className="text-4xl md:text-6xl font-bold text-white uppercase tracking-tight leading-[0.95]">
              AUMENTE SUA VISIBILIDADE
            </h2>
            <p className="text-base text-white/90 max-w-lg mx-auto lg:mx-0 font-light">
              Junte-se à nossa rede de parceiros e apresente seu estabelecimento para milhares 
              de viajantes apaixonados pelas belezas do Brasil.
            </p>
            <Button className="bg-[#FF7F50] hover:bg-[#FF6347] text-white rounded-md px-10 py-6 text-xs font-bold tracking-[0.2em] uppercase shadow-2xl">
              QUERO SER PARCEIRO
            </Button>
          </div>

          <motion.div
            initial={{ rotate: -10, scale: 0.9 }}
            whileInView={{ rotate: 0, scale: 1 }}
            transition={{ duration: 1, type: "spring" }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1546548970-71785318a17b?auto=format&fit=crop&q=80&w=600"
              alt="Coco e hibisco"
              className="w-full max-w-sm drop-shadow-[0_35px_35px_rgba(0,0,0,0.3)] rounded-3xl"
            />
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DestinationsLandingPage;