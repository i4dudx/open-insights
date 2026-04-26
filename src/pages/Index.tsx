import { Button } from "@/components/ui/button";
import { Star, Menu, X, Globe2, Search, User, ChevronDown, Plus, Play } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { PopularPackages } from "@/components/PopularPackages";
import { TravelHero } from "@/components/TravelHero";
import { TripSearch } from "@/components/TripSearch";

const Index = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen font-sans selection:bg-blue-500 selection:text-white bg-[#020617]">
      {/* Navbar */}
      <nav className="relative z-50 flex items-center justify-between px-8 lg:px-12 py-6 max-w-[1600px] mx-auto w-full">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 text-white"
        >
          <div className="w-10 h-10 rounded-full bg-blue-600/80 flex items-center justify-center">
            <Globe2 size={22} className="text-white" strokeWidth={2.5} />
          </div>
          <span className="text-3xl font-bold tracking-tight">Travin</span>
        </motion.div>

        {/* Desktop Menu - Pill */}
        <div className="hidden lg:flex items-center gap-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-10 py-4">
          <a href="#home" className="text-blue-400 text-sm font-bold tracking-wider uppercase">Início</a>
          <a href="#about" className="text-white/90 hover:text-white text-sm font-semibold tracking-wider uppercase transition-colors">Sobre Nós</a>
          <a href="#destination" className="text-white/90 hover:text-white text-sm font-semibold tracking-wider uppercase transition-colors">Destinos</a>
          <a href="#pages" className="text-white/90 hover:text-white text-sm font-semibold tracking-wider uppercase transition-colors flex items-center gap-1">
            Páginas <ChevronDown size={14} />
          </a>
          <a href="#blog" className="text-white/90 hover:text-white text-sm font-semibold tracking-wider uppercase transition-colors">Blog</a>
          <a href="#contact" className="text-white/90 hover:text-white text-sm font-semibold tracking-wider uppercase transition-colors">Contato</a>
        </div>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <button className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors">
            <User size={18} />
          </button>
          <button className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors">
            <Search size={18} />
          </button>
          <Button className="bg-[#2563eb] hover:bg-blue-700 text-white rounded-md px-7 py-6 text-sm font-bold tracking-wider uppercase transition-all hover:scale-105 active:scale-95 border-none">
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
            {["Início", "Sobre Nós", "Destinos", "Páginas", "Blog", "Contato"].map((item) => (
              <a key={item} href="#" className="text-white text-lg font-semibold uppercase tracking-wider">{item}</a>
            ))}
            <Button className="bg-[#2563eb] hover:bg-blue-700 w-full rounded-md py-6 text-sm font-bold uppercase tracking-wider">Reserve Agora</Button>
          </div>
        </motion.div>
      )}

      {/* Hero Section */}
      <TravelHero />

      {/* Featured Trio + Stats Section */}
      <section className="relative bg-[#020617] pt-12 lg:pt-20 pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {/* Three arched images */}
          <div className="relative flex items-end justify-center gap-4 lg:gap-8 mb-[-80px] lg:mb-[-120px] z-20">
            {/* Left arched image */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="relative w-[22%] aspect-[3/4] hidden md:block"
              style={{ borderTopLeftRadius: "9999px", borderTopRightRadius: "9999px", borderBottomLeftRadius: "1.5rem", borderBottomRightRadius: "1.5rem" }}
            >
              <div className="absolute inset-0 p-2 bg-[#020617]" style={{ borderTopLeftRadius: "9999px", borderTopRightRadius: "9999px", borderBottomLeftRadius: "1.5rem", borderBottomRightRadius: "1.5rem" }}>
                <img
                  src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800"
                  alt="Japanese pagoda temple"
                  className="w-full h-full object-cover"
                  style={{ borderTopLeftRadius: "9999px", borderTopRightRadius: "9999px", borderBottomLeftRadius: "1rem", borderBottomRightRadius: "1rem" }}
                />
              </div>
            </motion.div>

            {/* Center main arched image */}
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.9 }}
              className="relative w-full md:w-[36%] aspect-[3/4] group"
              style={{ borderTopLeftRadius: "9999px", borderTopRightRadius: "9999px", borderBottomLeftRadius: "2rem", borderBottomRightRadius: "2rem" }}
            >
              <div
                className="absolute inset-0 p-2 bg-[#020617]"
                style={{ borderTopLeftRadius: "9999px", borderTopRightRadius: "9999px", borderBottomLeftRadius: "2rem", borderBottomRightRadius: "2rem" }}
              >
                <img
                  src="https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&q=80&w=1200"
                  alt="Adventure couple with backpacks"
                  className="w-full h-full object-cover"
                  style={{ borderTopLeftRadius: "9999px", borderTopRightRadius: "9999px", borderBottomLeftRadius: "1.5rem", borderBottomRightRadius: "1.5rem" }}
                />
              </div>
              {/* Play button */}
              <button
                aria-label="Play video"
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl transition-transform hover:scale-110 active:scale-95 z-10"
              >
                <Play size={28} className="text-[#2563eb] ml-1" fill="currentColor" strokeWidth={0} />
              </button>
            </motion.div>

            {/* Right arched image */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="relative w-[22%] aspect-[3/4] hidden md:block"
              style={{ borderTopLeftRadius: "9999px", borderTopRightRadius: "9999px", borderBottomLeftRadius: "1.5rem", borderBottomRightRadius: "1.5rem" }}
            >
              <div className="absolute inset-0 p-2 bg-[#020617]" style={{ borderTopLeftRadius: "9999px", borderTopRightRadius: "9999px", borderBottomLeftRadius: "1.5rem", borderBottomRightRadius: "1.5rem" }}>
                <img
                  src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=800"
                  alt="Eiffel Tower in Paris"
                  className="w-full h-full object-cover"
                  style={{ borderTopLeftRadius: "9999px", borderTopRightRadius: "9999px", borderBottomLeftRadius: "1rem", borderBottomRightRadius: "1rem" }}
                />
              </div>
            </motion.div>
          </div>

          {/* Stats blue bar */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative z-10 bg-[#2563eb] rounded-[2rem] px-8 lg:px-16 py-10 lg:py-12 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-0"
          >
            {/* Best Experiences */}
            <div className="flex items-center gap-6 md:pl-4 lg:pl-8">
              <CircularStat value={90} />
              <div>
                <h3 className="font-serif text-white text-3xl lg:text-4xl mb-2">Melhores Experiências</h3>
                <p className="text-white/85 text-sm lg:text-base leading-relaxed max-w-xs">
                  Proporcionamos momentos inesquecíveis em cada destino que você escolher.
                </p>
              </div>
            </div>

            {/* Affordable Price */}
            <div className="flex items-center gap-6 md:justify-end md:pr-4 lg:pr-8">
              <CircularStat value={95} />
              <div>
                <h3 className="font-serif text-white text-3xl lg:text-4xl mb-2">Preços Acessíveis</h3>
                <p className="text-white/85 text-sm lg:text-base leading-relaxed max-w-xs">
                  Oferecemos os melhores pacotes com custos que cabem no seu orçamento.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Popular Packages Section */}
      <PopularPackages />

      {/* Choose Your Trip Section */}
      <TripSearch />
    </div>
  );
};

const CircularStat = ({ value }: { value: number }) => {
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative w-20 h-20 lg:w-24 lg:h-24 flex-shrink-0">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 80 80">
        <circle
          cx="40"
          cy="40"
          r={radius}
          fill="transparent"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth="4"
        />
        <motion.circle
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: offset }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 1.6, ease: "easeOut" }}
          cx="40"
          cy="40"
          r={radius}
          fill="transparent"
          stroke="white"
          strokeWidth="4"
          strokeDasharray={circumference}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-white font-serif text-xl lg:text-2xl">
        {value}%
      </div>
    </div>
  );
};

export default Index;