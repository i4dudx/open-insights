import { Button } from "@/components/ui/button";
import { Star, Menu, X, Globe2, Search, User, ChevronDown, CheckCircle2, Play, Phone, ArrowRight, Facebook, Twitter, Instagram, MessageCircle, Globe, Quote } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Footer } from "@/components/Footer";

const About = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const packages = [
    {
      id: 1,
      country: "Suíça",
      image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&q=80&w=800",
      title: "Caminhadas e Trekking nas Montanhas dos Alpes",
      pax: 12,
      time: "7 Dias",
      price: 1250,
    },
    {
      id: 2,
      country: "Indonésia",
      image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800",
      title: "Explore o Paraíso Tropical de Bali",
      pax: 10,
      time: "5 Dias",
      price: 850,
    },
    {
      id: 3,
      country: "Vietnã",
      image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=800",
      title: "Descubra a Beleza Natural da Baía de Ha Long",
      pax: 15,
      time: "6 Dias",
      price: 980,
    },
  ];

  return (
    <div className="min-h-screen font-sans selection:bg-[#2E5BFF] selection:text-white bg-[#0A0E1A]">
      {/* 1. Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex flex-col">
        {/* Background with Drone Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1544735745-b89b1b2545d0?auto=format&fit=crop&q=80&w=1920" 
            alt="Tropical Island Drone View" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        {/* Navigation */}
        <nav className="relative z-50 flex items-center justify-between px-8 lg:px-12 py-6 max-w-[1600px] mx-auto w-full">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 text-white"
          >
            <div className="w-10 h-10 rounded-full bg-[#2E5BFF] flex items-center justify-center">
              <Globe2 size={22} className="text-white" strokeWidth={2.5} />
            </div>
            <span className="text-3xl font-bold tracking-tight">Travein</span>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8 text-white/90">
            <Link to="/" className="hover:text-white text-sm font-semibold tracking-wider uppercase transition-colors">Início</Link>
            <Link to="/about" className="text-[#2E5BFF] text-sm font-bold tracking-wider uppercase transition-colors">Sobre Nós</Link>
            <a href="#" className="hover:text-white text-sm font-semibold tracking-wider uppercase transition-colors">Destinos</a>
            <a href="#" className="hover:text-white text-sm font-semibold tracking-wider uppercase transition-colors">Blog</a>
            <a href="#" className="hover:text-white text-sm font-semibold tracking-wider uppercase transition-colors">Contato</a>
          </div>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <button className="text-white hover:text-[#2E5BFF] transition-colors">
              <User size={20} />
            </button>
            <Button className="bg-[#2E5BFF] hover:bg-[#1a44e6] text-white rounded-full px-8 py-6 text-sm font-bold tracking-wider uppercase transition-all shadow-lg hover:shadow-[#2E5BFF]/20">
              Reserve Agora
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="lg:hidden text-white p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="lg:hidden absolute top-24 left-6 right-6 z-50 bg-[#0A0E1A]/95 backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-2xl"
          >
            <div className="flex flex-col gap-6 text-center">
              {["Início", "Sobre Nós", "Destinos", "Blog", "Contato"].map((item) => (
                <Link key={item} to={item === "Início" ? "/" : "/about"} className="text-white text-lg font-semibold uppercase tracking-wider">{item}</Link>
              ))}
              <Button className="bg-[#2E5BFF] hover:bg-[#1a44e6] w-full rounded-full py-6 text-sm font-bold uppercase tracking-wider">Reserve Agora</Button>
            </div>
          </motion.div>
        )}

        {/* Hero Content */}
        <div className="relative z-10 flex-grow flex items-center justify-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-serif font-bold text-white text-center"
          >
            Sobre Nós
          </motion.h1>
        </div>
      </section>

      {/* 2. Seção de Introdução */}
      <section className="bg-[#0A0E1A] py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side: Images */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[3/4] max-w-[500px] mx-auto">
              <img 
                src="https://images.unsplash.com/photo-1501503069356-3c6b82a17d89?auto=format&fit=crop&q=80&w=800" 
                alt="Travelers" 
                className="w-full h-full object-cover"
              />
              {/* Play Button */}
              <button className="absolute inset-0 m-auto w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform group">
                <Play size={32} className="text-[#2E5BFF] fill-[#2E5BFF] group-hover:scale-110 transition-transform ml-1" />
              </button>
            </div>
          </motion.div>

          {/* Right Side: Text */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <span className="text-[#2E5BFF] font-bold tracking-[0.2em] uppercase">NOSSA INTRODUÇÃO</span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white leading-tight">
              Sua Jornada Começa Conosco !!
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Dedicamo-nos a transformar cada viagem numa experiência única e luxuosa. Com anos de experiência no setor de turismo de alto padrão, a Travein orgulha-se de oferecer destinos exclusivos que superam as expectativas. Nossa missão é conectar pessoas a momentos inesquecíveis, com total segurança e conforto.
            </p>

            {/* Blockquote */}
            <div className="bg-[#2E5BFF] p-8 rounded-2xl relative">
              <Quote className="absolute top-4 left-4 text-white/20 w-12 h-12" />
              <p className="text-white italic text-xl relative z-10 pl-8">
                "Viajar não é apenas ver novos lugares, é ganhar novas perspectivas e criar memórias que durarão para sempre."
              </p>
            </div>

            {/* Benefits List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "Destinos Exclusivos",
                "Suporte 24/7",
                "Experiências Luxuosas",
                "Segurança Garantida"
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="bg-[#2E5BFF] rounded-full p-1">
                    <CheckCircle2 size={16} className="text-white" />
                  </div>
                  <span className="text-white font-semibold">{item}</span>
                </div>
              ))}
            </div>

            {/* Small Images */}
            <div className="flex gap-4">
              <img 
                src="https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&q=80&w=400" 
                alt="Eiffel Tower" 
                className="w-1/2 h-40 object-cover rounded-2xl"
              />
              <img 
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=400" 
                alt="Tropical Coast" 
                className="w-1/2 h-40 object-cover rounded-2xl"
              />
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-6 pt-4">
              <Button className="bg-[#2E5BFF] hover:bg-[#1a44e6] text-white rounded-full px-10 py-7 text-sm font-bold tracking-wider uppercase shadow-xl">
                RESERVAR TOUR
              </Button>
              <Button variant="outline" className="bg-white hover:bg-gray-100 text-[#0A0E1A] border-none rounded-full px-10 py-7 text-sm font-bold tracking-wider uppercase shadow-xl flex items-center gap-3">
                <Phone size={20} className="text-[#2E5BFF]" />
                +254-890-0055
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Seção de Pacotes Populares */}
      <section className="bg-white py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#0A0E1A] text-5xl md:text-6xl font-serif font-bold mb-16"
          >
            Oferecemos os Melhores Pacotes
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white rounded-3xl overflow-hidden shadow-[0_10px_50px_rgba(0,0,0,0.08)] border border-gray-100 hover:y-[-10px] transition-all duration-300"
              >
                {/* Card Top Image */}
                <div className="relative h-64 overflow-hidden">
                  <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 left-4 bg-[#2E5BFF] rounded-full px-4 py-1.5 flex items-center gap-2">
                    <Globe size={14} className="text-white" />
                    <span className="text-white text-xs font-bold uppercase tracking-wider">{pkg.country}</span>
                  </div>
                  {/* Rating Overlay */}
                  <div className="absolute bottom-4 right-4 bg-white/20 backdrop-blur-md rounded-full px-3 py-1 flex gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={10} fill="gold" className="text-yellow-500" />
                    ))}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-8 text-left">
                  <h3 className="text-[#0A0E1A] text-xl font-bold mb-6 group-hover:text-[#2E5BFF] transition-colors">
                    {pkg.title}
                  </h3>
                  <div className="flex items-center gap-6 mb-8 text-gray-500">
                    <div className="flex items-center gap-2">
                      <User size={18} className="text-[#2E5BFF]" />
                      <span className="text-sm">Pax: {pkg.pax}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Search size={18} className="text-[#2E5BFF]" />
                      <span className="text-sm">Tempo: {pkg.time}</span>
                    </div>
                  </div>
                  <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                    <div>
                      <p className="text-gray-400 text-xs uppercase font-bold tracking-widest">A partir de:</p>
                      <p className="text-[#2E5BFF] text-2xl font-bold">${pkg.price}</p>
                    </div>
                    <a href="#" className="flex items-center gap-2 text-[#0A0E1A] font-bold text-sm uppercase tracking-wider group/link hover:text-[#2E5BFF] transition-colors">
                      RESERVAR AGORA <ArrowRight size={18} className="group-hover/link:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Footer */}
      <footer className="relative bg-[#2E5BFF] text-white overflow-hidden pt-24">
        {/* World Map Dots Pattern */}
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
            backgroundSize: '30px 30px'
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
            {/* Column 1 */}
            <div className="space-y-8">
              <h3 className="text-3xl font-serif font-bold">Sobre a Empresa</h3>
              <p className="text-white/80 leading-relaxed text-lg">
                Travein é líder em turismo de luxo, proporcionando experiências inesquecíveis nos destinos mais deslumbrantes do planeta. Nosso compromisso é com a excelência e a satisfação total de nossos clientes.
              </p>
              <div className="flex gap-4">
                {[Facebook, Twitter, Instagram, MessageCircle].map((Icon, i) => (
                  <a key={i} href="#" className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center hover:bg-white hover:text-[#2E5BFF] transition-all">
                    <Icon size={20} />
                  </a>
                ))}
              </div>
            </div>

            {/* Column 2 */}
            <div className="space-y-8">
              <h3 className="text-3xl font-serif font-bold">Suporte ao Cliente</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-white/60 text-xs uppercase font-bold">Telefone</p>
                    <p className="text-xl font-bold">+254-890-0055</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                    <Globe size={20} />
                  </div>
                  <div>
                    <p className="text-white/60 text-xs uppercase font-bold">Email</p>
                    <p className="text-xl font-bold">contato@travein.com.br</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 3 */}
            <div className="space-y-8">
              <h3 className="text-3xl font-serif font-bold">Receba Novidades</h3>
              <p className="text-white/80">Inscreva-se em nossa newsletter para receber ofertas exclusivas e dicas de viagem.</p>
              <div className="space-y-4">
                <input 
                  type="email" 
                  placeholder="Seu endereço de e-mail.." 
                  className="w-full px-6 py-4 rounded-full bg-white text-gray-900 focus:outline-none placeholder:text-gray-400"
                />
                <Button className="w-full bg-white hover:bg-gray-100 text-[#2E5BFF] rounded-full py-7 text-sm font-bold uppercase tracking-widest shadow-lg">
                  ASSINAR AGORA
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="bg-[#0A0E1A]/40 border-t border-white/10 py-8 text-center">
          <p className="text-white/60 text-sm">
            Copyright © 2024 <span className="font-bold text-white">Travein</span>. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default About;
