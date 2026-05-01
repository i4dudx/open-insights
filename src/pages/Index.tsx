import { Button } from "@/components/ui/button";
import { Star, Menu, X, Search, User, ChevronDown, Plus, Play, History, Target, Users } from "lucide-react";
import { Logo } from "@/components/Logo";
import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { PopularPackages } from "@/components/PopularPackages";
import { TravelHero } from "@/components/TravelHero";
import { TripSearch } from "@/components/TripSearch";
import { TourCategories } from "@/components/TourCategories";
import { GalleryCollection } from "@/components/GalleryCollection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { Footer } from "@/components/Footer";
import { RecentBlogs } from "@/components/RecentBlogs";
import { FAQSection } from "@/components/FAQSection";
import { VirtualAssistant } from "@/components/VirtualAssistant";

const Index = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen font-sans selection:bg-paradise-orange selection:text-white bg-background">
      {/* Navbar */}
      <nav className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-8 lg:px-12 py-6 max-w-[1600px] mx-auto w-full">
        {/* Logo */}
        <Logo />

        {/* Desktop Menu - Pill */}
        <div className="hidden lg:flex items-center gap-8 bg-white/95 backdrop-blur-md shadow-sm border border-border/50 rounded-full px-10 py-4">
          <a href="#home" className="text-primary text-sm font-bold tracking-wider uppercase">Início</a>
          <Link to="/about" className="text-foreground/80 hover:text-primary text-sm font-semibold tracking-wider uppercase transition-colors">Sobre Nós</Link>
          <a href="#destination" className="text-foreground/80 hover:text-primary text-sm font-semibold tracking-wider uppercase transition-colors">Destinos</a>
          <a href="#pages" className="text-foreground/80 hover:text-primary text-sm font-semibold tracking-wider uppercase transition-colors flex items-center gap-1">
            Páginas <ChevronDown size={14} />
          </a>
          <Link to="/blog" className="text-foreground/80 hover:text-primary text-sm font-semibold tracking-wider uppercase transition-colors">Blog</Link>
          <a href="#contact" className="text-foreground/80 hover:text-primary text-sm font-semibold tracking-wider uppercase transition-colors">Contato</a>
        </div>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <button className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white bg-white/10 backdrop-blur-md hover:bg-white/20 transition-colors">
            <User size={18} />
          </button>
          <button className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white bg-white/10 backdrop-blur-md hover:bg-white/20 transition-colors">
            <Search size={18} />
          </button>
          <Button className="bg-secondary hover:bg-secondary/90 text-white rounded-md px-7 py-6 text-sm font-bold tracking-wider uppercase transition-all hover:scale-105 active:scale-95 border-none">
            Reserve Agora
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden text-white p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:hidden absolute top-24 left-6 right-6 z-50 bg-[#020617]/95 backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-2xl"
        >
          <div className="flex flex-col gap-6 text-center">
            {["Início", "Sobre Nós", "Destinos", "Páginas", "Blog", "Contato"].map((item) => {
              const to = item === "Sobre Nós" ? "/about" : item === "Blog" ? "/blog" : "/";
              return <Link key={item} to={to} className="text-white text-lg font-semibold uppercase tracking-wider">{item}</Link>
            })}
            <Button className="bg-[#2563eb] hover:bg-blue-700 w-full rounded-md py-6 text-sm font-bold uppercase tracking-wider">Reserve Agora</Button>
          </div>
        </motion.div>
      )}

      {/* Hero Section */}
      <TravelHero />

      {/* Popular Packages Section */}
      <PopularPackages />

      {/* Perfil Institucional resumido */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Desde 1993</span>
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                33 anos criando experiências <span className="text-primary">inesquecíveis</span>
              </h2>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                Fundada em 30 de abril de 1993, a Paradise Turismo nasceu da visão de transformar viagens em memórias eternas. Hoje, somos referência em excelência, conectando viajantes às melhores experiências do Nordeste e do mundo.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <History className="text-primary" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Tradição</h4>
                    <p className="text-sm text-slate-600">Três décadas de atuação sólida no mercado.</p>
                  </div>
                </div>
                <div className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center shrink-0">
                    <Target className="text-secondary" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Missão</h4>
                    <p className="text-sm text-slate-600">Promover turismo sustentável e cultural.</p>
                  </div>
                </div>
              </div>

              <Link to="/about">
                <Button className="bg-primary hover:bg-primary/90 text-white px-8 py-6 rounded-full text-base font-bold transition-all">
                  Conheça nossa história
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl aspect-[4/5]">
                <img 
                  src="https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=1287&auto=format&fit=crop" 
                  alt="Paradise Turismo Experiência" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-secondary rounded-full filter blur-3xl opacity-20 -z-0"></div>
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-primary rounded-full filter blur-3xl opacity-20 -z-0"></div>
              
              <div className="absolute bottom-10 right-10 z-20 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 hidden md:block">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-paradise-orange flex items-center justify-center text-white">
                    <Users size={24} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-slate-900">+100k</p>
                    <p className="text-sm text-slate-600">Clientes Atendidos</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <TourCategories />
      <GalleryCollection />
      <TestimonialsSection />
      <RecentBlogs />
      <FAQSection />
      <Footer />
      <VirtualAssistant />
    </div>
  );
};

export default Index;