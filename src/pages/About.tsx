import { Button } from "@/components/ui/button";
import { Star, Menu, X, Search, User, ChevronDown, CheckCircle2, Play, Phone, ArrowRight, Facebook, Twitter, Instagram, MessageCircle, Globe, Quote } from "lucide-react";
import { Logo } from "@/components/Logo";
import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Footer } from "@/components/Footer";
import aboutGroup1 from "@/assets/about-group-1.jpg";
import aboutGroup2 from "@/assets/about-group-2.jpg";
import aboutGroup3 from "@/assets/about-group-3.jpg";
import aboutGroup4 from "@/assets/about-group-4.jpg";
import aboutHero from "@/assets/about-hero.jpg";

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
    <div className="min-h-screen font-sans selection:bg-paradise-orange selection:text-white bg-white">
      {/* 1. Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex flex-col">
        {/* Background with Drone Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={aboutHero} 
            alt="Tropical Island Drone View" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        {/* Navigation */}
        <nav className="relative z-50 flex items-center justify-between px-8 lg:px-12 py-6 max-w-[1600px] mx-auto w-full">
          {/* Logo */}
          <Logo />

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8 text-white/90">
            <Link to="/" className="hover:text-white text-sm font-semibold tracking-wider uppercase transition-colors">Início</Link>
            <Link to="/about" className="text-primary text-sm font-bold tracking-wider uppercase transition-colors">Sobre Nós</Link>
            <a href="/#packages" className="hover:text-white text-sm font-semibold tracking-wider uppercase transition-colors">Destinos</a>
            <Link to="/blog" className="hover:text-white text-sm font-semibold tracking-wider uppercase transition-colors">Blog</Link>
            <a 
              href="https://wa.me/5581982296400?text=Olá!%20Gostaria%20de%20entrar%20em%20contato." 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-white text-sm font-semibold tracking-wider uppercase transition-colors"
            >
              Contato
            </a>
          </div>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <button className="text-white hover:text-secondary transition-colors">
              <User size={20} />
            </button>
            <Button 
              onClick={() => window.open("https://wa.me/5581982296400?text=Olá!%20Gostaria%20de%20fazer%20uma%20reserva.", "_blank")}
              className="bg-secondary hover:bg-secondary/90 text-white rounded-full px-8 py-6 text-sm font-bold tracking-wider uppercase transition-all shadow-lg hover:shadow-secondary/20"
            >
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
              {["Início", "Sobre Nós", "Destinos", "Blog", "Contato"].map((item) => {
                const isExternal = item === "Contato" || item === "Destinos";
                const href = item === "Contato" ? "https://wa.me/5581982296400?text=Olá!%20Gostaria%20de%20entrar%20em%20contato." : "/#packages";
                const to = item === "Início" ? "/" : "/about";
                
                if (isExternal) {
                  return (
                    <a 
                      key={item} 
                      href={href} 
                      target={item === "Contato" ? "_blank" : undefined}
                      rel={item === "Contato" ? "noopener noreferrer" : undefined}
                      className="text-white text-lg font-semibold uppercase tracking-wider"
                    >
                      {item}
                    </a>
                  );
                }
                return <Link key={item} to={to} className="text-white text-lg font-semibold uppercase tracking-wider">{item}</Link>
              })}
              <Button 
                onClick={() => window.open("https://wa.me/5581982296400?text=Olá!%20Gostaria%20de%20fazer%20uma%20reserva.", "_blank")}
                className="bg-secondary hover:bg-secondary/90 w-full rounded-full py-6 text-sm font-bold uppercase tracking-wider"
              >
                Reserve Agora
              </Button>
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

      {/* 2. História da Paradise Turismo */}
      <section className="bg-white py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Side: History & Mission */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <span className="text-secondary font-bold tracking-[0.2em] uppercase block">NOSSA HISTÓRIA</span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-foreground leading-tight">
              Paradise Turismo: 33 anos de excelência
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              Fundada em 30 de abril de 1993, a Paradise Turismo e Eventos nasceu da visão empreendedora de um jovem turismólogo formado pela UNICAP que identificou, ainda no início da década de 1990, o potencial transformador do setor de turismo no Brasil.
            </p>
            <p className="text-slate-600 text-lg leading-relaxed">
              Consolidada como referência em Pernambuco, combinamos espírito inovador, gestão técnica e foco contínuo na qualidade do atendimento para oferecer experiências de viagem autênticas, seguras e memoráveis.
            </p>

            <div className="bg-primary-dark p-8 rounded-2xl relative shadow-xl">
              <Quote className="absolute top-4 left-4 text-white/20 w-12 h-12" />
              <p className="text-white italic text-xl relative z-10 pl-8">
                "Nossa missão é oferecer soluções personalizadas que valorizem a cultura local e promovam o desenvolvimento sustentável das comunidades atendidas."
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              <div className="flex flex-col gap-2 p-6 bg-slate-50 rounded-xl border border-slate-100">
                <Globe className="text-secondary mb-2" size={32} />
                <h4 className="font-bold text-foreground">Portfólio Amplo</h4>
                <p className="text-sm text-slate-600">Pacotes personalizados, excursões pedagógicas, culturais e ecológicas nacionais e internacionais.</p>
              </div>
              <div className="flex flex-col gap-2 p-6 bg-slate-50 rounded-xl border border-slate-100">
                <CheckCircle2 className="text-paradise-green mb-2" size={32} />
                <h4 className="font-bold text-foreground">Credibilidade</h4>
                <p className="text-sm text-slate-600">Credenciada pelo Ministério do Turismo, com rigorosos controles operacionais e governança.</p>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Team & Management */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl">
              <img 
                src={aboutGroup1} 
                alt="Equipe Paradise Turismo com clientes" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                <p className="text-white font-medium text-lg">Gestão técnica orientada por especialistas da UNICAP e profissionais experientes.</p>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-3xl font-serif font-bold text-foreground">Nossa Equipe e Diferenciais</h3>
              <ul className="space-y-4">
                {[
                  "Agentes especialistas em montagem de pacotes consultivos.",
                  "Guias qualificados e cadastrados nos órgãos competentes.",
                  "Investimento em jovens talentos de instituições pernambucanas.",
                  "Curadoria de roteiros exclusivos com atenção aos detalhes.",
                  "Atendimento pós-venda estruturado para total satisfação."
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <div className="bg-secondary/10 rounded-full p-1 mt-1">
                      <CheckCircle2 size={18} className="text-secondary" />
                    </div>
                    <span className="text-slate-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4">
              <Button 
                onClick={() => window.open("https://wa.me/5581982296400?text=Olá!%20Gostaria%20de%20falar%20com%20um%20consultor.", "_blank")}
                className="bg-secondary hover:bg-secondary/90 text-white rounded-full px-10 py-7 text-sm font-bold tracking-wider uppercase shadow-xl flex items-center gap-3"
              >
                <MessageCircle size={20} />
                FALE COM UM CONSULTOR
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Visão e Resultados */}
      <section className="bg-slate-50 py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-8"
            >
              <h3 className="text-4xl font-serif font-bold text-foreground">Visão de Futuro e Posicionamento</h3>
              <p className="text-slate-600 text-lg leading-relaxed">
                Nossa meta é expandir a atuação por meio de soluções digitais e consolidar a marca como referência em experiências culturais e sustentáveis no Nordeste. Somos uma empresa madura, orientada por métricas de desempenho e pela busca contínua de novas oportunidades de mercado, sempre mantendo o compromisso com o desenvolvimento regional.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <h4 className="text-xl font-bold text-primary flex items-center gap-2">
                    <Star size={20} className="fill-primary" /> Atuação
                  </h4>
                  <p className="text-slate-600">Sede em Jaboatão dos Guararapes, atendendo toda a região metropolitana do Recife com operações nacionais e internacionais.</p>
                </div>
                <div className="space-y-3">
                  <h4 className="text-xl font-bold text-primary flex items-center gap-2">
                    <Star size={20} className="fill-primary" /> Diferencial
                  </h4>
                  <p className="text-slate-600">Transformamos o turismo em um investimento sustentável, criando memórias através de projetos sazonais e roteiros exclusivos.</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="bg-primary-dark text-white p-10 rounded-3xl shadow-2xl flex flex-col justify-center text-center space-y-6"
            >
              <div className="text-6xl font-serif font-bold text-secondary">33+</div>
              <div className="text-xl font-bold tracking-widest uppercase">Anos de História</div>
              <div className="h-px bg-white/20 w-1/2 mx-auto" />
              <p className="text-white/80 italic">"Consolidando parcerias estratégicas com fornecedores, prestadores locais e instituições educacionais."</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Galeria de Momentos */}
      <section className="bg-white py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16 space-y-4"
          >
            <span className="text-secondary font-bold tracking-[0.2em] uppercase block">NOSSOS VIAJANTES</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
              Momentos inesquecíveis
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Mais de três décadas criando memórias com pessoas reais em destinos incríveis pelo Brasil.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[aboutGroup2, aboutGroup3, aboutGroup4].map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-xl group"
              >
                <img
                  src={img}
                  alt={`Grupo de viajantes Paradise Turismo ${idx + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Footer */}
      <Footer />
    </div>
  );
};

export default About;
