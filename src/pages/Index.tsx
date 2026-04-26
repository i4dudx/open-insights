import { Button } from "@/components/ui/button";
import { Star, Menu, X, Globe2, Search, User, ChevronDown, Plus, Play, Box, LineChart, Bell } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const Index = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen font-sans selection:bg-blue-500 selection:text-white bg-blue-950">
      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden flex flex-col">
        {/* Background Image & Overlay */}
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <img
            src="https://images.unsplash.com/photo-1610641818989-c2051b5e2cfd?auto=format&fit=crop&q=80&w=2400"
            alt="Paisagem aérea de Fernando de Noronha com Morro Dois Irmãos"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-blue-950/55" />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950/40 via-transparent to-blue-950/30" />
        </motion.div>

        {/* Navbar */}
        <nav className="relative z-50 flex items-center justify-between px-8 lg:px-12 py-6 max-w-[1600px] mx-auto w-full">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 text-white"
          >
            <div className="w-10 h-10 rounded-full bg-blue-500/80 flex items-center justify-center">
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
            <Button className="bg-blue-500 hover:bg-blue-600 text-white rounded-md px-7 py-6 text-sm font-bold tracking-wider uppercase transition-all hover:scale-105 active:scale-95 border-none">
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
            className="lg:hidden absolute top-24 left-6 right-6 z-50 bg-blue-900/95 backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-2xl"
          >
            <div className="flex flex-col gap-6 text-center">
              {["Início", "Sobre Nós", "Destinos", "Páginas", "Blog", "Contato"].map((item) => (
                <a key={item} href="#" className="text-white text-lg font-semibold uppercase tracking-wider">{item}</a>
              ))}
              <Button className="bg-blue-500 hover:bg-blue-600 w-full rounded-md py-6 text-sm font-bold uppercase tracking-wider">Reserve Agora</Button>
            </div>
          </motion.div>
        )}

        {/* Hero Content */}
        <div className="relative z-10 max-w-[1600px] mx-auto px-8 lg:px-12 pt-12 lg:pt-20 pb-16 flex-grow flex flex-col justify-center w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="max-w-5xl"
          >
            {/* Eyebrow */}
            <p className="text-white font-semibold tracking-[0.3em] text-sm mb-8 uppercase">
              Negócio de Viagens e Turismo
            </p>

            {/* Headline - Serif */}
            <h1 className="font-serif text-white text-6xl md:text-8xl lg:text-[9rem] leading-[1.05] mb-16 font-normal">
              Sua Grande Jornada<br />
              Começa Conosco !!
            </h1>

            {/* Description + Social Proof Row */}
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
              <p className="text-white/80 text-base lg:text-lg leading-relaxed max-w-md">
                Sua próxima aventura começa aqui. Oferecemos as melhores experiências de viagem com conforto e segurança para você e sua família explorarem o mundo.
              </p>

              {/* Social Proof */}
              <div className="flex items-center gap-5 lg:justify-end">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <img
                      key={i}
                      src={`https://i.pravatar.cc/150?u=traveler${i}`}
                      className="w-14 h-14 rounded-full border-[3px] border-white object-cover"
                      alt="Happy customer"
                    />
                  ))}
                  <div className="w-14 h-14 rounded-full border-[3px] border-white bg-blue-500 flex items-center justify-center text-white">
                    <Plus size={22} strokeWidth={2.5} />
                  </div>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-baseline gap-2">
                    <span className="text-white font-bold text-3xl">25k+</span>
                    <span className="text-white font-semibold text-base">Clientes Felizes</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex text-yellow-400">
                      {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={16} fill="currentColor" strokeWidth={0} />)}
                    </div>
                    <span className="text-white/80 text-sm">(Avaliações Positivas)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button className="bg-blue-500 hover:bg-blue-600 text-white rounded-md px-10 py-7 text-sm font-bold tracking-wider uppercase transition-all hover:scale-105 active:scale-95 border-none">
                Saiba Mais
              </Button>
              <Button
                variant="outline"
                className="border-2 border-white/40 text-white bg-transparent hover:bg-white/10 rounded-md px-10 py-7 text-sm font-bold tracking-wider uppercase transition-all"
              >
                Reserve Sua Viagem
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Trio + Stats Section */}
      <section className="relative bg-blue-950 pt-20 lg:pt-28 pb-24 overflow-hidden">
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
              <div className="absolute inset-0 p-2 bg-blue-950" style={{ borderTopLeftRadius: "9999px", borderTopRightRadius: "9999px", borderBottomLeftRadius: "1.5rem", borderBottomRightRadius: "1.5rem" }}>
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
                className="absolute inset-0 p-2 bg-blue-950"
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
                <Play size={28} className="text-blue-500 ml-1" fill="currentColor" strokeWidth={0} />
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
              <div className="absolute inset-0 p-2 bg-blue-950" style={{ borderTopLeftRadius: "9999px", borderTopRightRadius: "9999px", borderBottomLeftRadius: "1.5rem", borderBottomRightRadius: "1.5rem" }}>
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
            className="relative z-10 bg-blue-500 rounded-[2rem] px-8 lg:px-16 py-10 lg:py-12 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-0"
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
      
      {/* New Fleet Management Features Section */}
      <section className="bg-white py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-blue-950 mb-4 max-w-3xl mx-auto leading-tight">
              A maneira fácil de gerenciar e otimizar sua frota
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Feature 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-blue-500">
                <Box size={32} />
              </div>
              <h3 className="text-xl font-bold text-blue-950 mb-3">Gestão de Veículos</h3>
              <p className="text-slate-600 leading-relaxed">
                Centralize os dados do seu veículo e o histórico de manutenção em uma plataforma fácil de usar.
              </p>
            </motion.div>

            {/* Feature 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-blue-500">
                <LineChart size={32} />
              </div>
              <h3 className="text-xl font-bold text-blue-950 mb-3">Rastreamento em Tempo Real</h3>
              <p className="text-slate-600 leading-relaxed">
                Monitore o desempenho e a localização da sua frota com nosso avançado sistema de rastreamento.
              </p>
            </motion.div>

            {/* Feature 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-blue-500">
                <Bell size={32} />
              </div>
              <h3 className="text-xl font-bold text-blue-950 mb-3">Alertas Inteligentes</h3>
              <p className="text-slate-600 leading-relaxed">
                Fique à frente de problemas potenciais com alertas automatizados para manutenção e eficiência.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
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
