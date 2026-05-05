import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Camera, Star, Users, Shield, Info, ArrowLeft, Calendar, Clock, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { destinationsData } from "@/data/destinationsData";
import { Footer } from "@/components/Footer";

const DestinationLandingPage = () => {
  const { slug } = useParams();
  const destination = destinationsData.find((d) => d.slug === slug);

  if (!destination) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#020617] text-white p-6 text-center">
        <h1 className="text-4xl font-serif mb-6">Destino não encontrado</h1>
        <p className="text-slate-400 mb-8">O paraíso que você procura ainda está sendo mapeado.</p>
        <Button asChild className="bg-paradise-orange hover:bg-paradise-orange/90 text-white rounded-full px-8 py-6">
          <Link to="/">Voltar ao Início</Link>
        </Button>
      </div>
    );
  }

  const whatsappLink = `https://wa.me/5581982296400?text=${encodeURIComponent(`Olá! Quero Reservar meu Lugar no Paraíso para o destino: ${destination.title}`)}`;

  return (
    <div className="min-h-screen bg-[#020617] text-white selection:bg-paradise-orange selection:text-white overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden">
        <motion.div 
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img 
            src={destination.heroImage} 
            alt={destination.title}
            className="w-full h-full object-cover"
          />
        </motion.div>
        
        {/* Dark Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent" />
        <div className="absolute inset-0 bg-black/40" />
        
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-24 z-10">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-6 text-paradise-orange font-bold uppercase tracking-[0.4em] text-sm">
                <MapPin size={18} />
                Paradise Expedições
              </div>
              <h1 className="text-5xl md:text-8xl font-serif mb-8 leading-tight max-w-5xl">{destination.title}</h1>
              
              <div className="flex flex-wrap gap-6 mb-12">
                <div className="flex items-center gap-3 bg-white/10 backdrop-blur-xl px-8 py-4 rounded-2xl border border-white/20">
                  <Calendar className="text-paradise-orange" size={20} />
                  <span className="font-bold tracking-wide">{destination.date}</span>
                </div>
              </div>

              <Button 
                onClick={() => window.open(whatsappLink, "_blank")}
                className="bg-paradise-orange hover:bg-paradise-orange/90 text-white font-black px-12 py-9 rounded-full text-xl uppercase tracking-widest transition-all hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(243,146,0,0.3)] border-none"
              >
                Quero Reservar meu Lugar no Paraíso
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <main className="max-w-7xl mx-auto px-6 py-24 lg:py-40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
          
          <div className="lg:col-span-8 space-y-32">
            
            {/* Description & History */}
            <section className="space-y-12">
              <div className="inline-block px-5 py-2 rounded-full bg-paradise-orange/10 border border-paradise-orange/20 text-paradise-orange text-xs font-black uppercase tracking-widest">
                Sobre a Viagem
              </div>
              <h2 className="text-4xl md:text-6xl font-serif leading-tight">
                A História e o <br/><span className="text-paradise-orange italic">Brilho nos Olhos</span>
              </h2>
              <div className="space-y-8">
                <p className="text-2xl text-slate-200 leading-relaxed font-light italic border-l-4 border-paradise-orange pl-8">
                  "{destination.description}"
                </p>
                <p className="text-lg text-slate-400 leading-relaxed max-w-3xl">
                  {destination.history}
                </p>
              </div>
            </section>

            {/* Experiences Section */}
            <section className="space-y-16">
              <h2 className="text-4xl font-serif flex items-center gap-6">
                <span className="w-16 h-px bg-paradise-orange"></span>
                O que viveremos
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {destination.highlights.map((highlight, idx) => (
                  <motion.div 
                    key={idx}
                    whileHover={{ y: -10 }}
                    className="group p-10 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[3rem] transition-all hover:bg-white/10"
                  >
                    <div className="w-16 h-16 rounded-3xl bg-paradise-orange/20 flex items-center justify-center mb-8 group-hover:bg-paradise-orange transition-all duration-500">
                      <Star className="text-paradise-orange group-hover:text-white transition-colors" size={32} />
                    </div>
                    <h4 className="text-2xl font-bold mb-4">{highlight}</h4>
                    <p className="text-slate-500 leading-relaxed">Momento exclusivo planejado para proporcionar uma conexão única com o destino.</p>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Gallery Mosaic */}
            <section className="space-y-16">
              <h3 className="text-3xl font-serif flex items-center gap-6">
                <Camera className="text-paradise-orange" />
                Fragmentos do Paraíso
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                {destination.gallery.map((img, idx) => (
                  <motion.div 
                    key={idx}
                    whileHover={{ scale: 1.03 }}
                    className={`rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl ${idx === 0 ? 'md:col-span-2 md:h-[600px] h-96' : 'h-72'}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
                  </motion.div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-16">
            
            {/* Paradise Differentiators */}
            <div className="p-12 bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[4rem] sticky top-32 space-y-12">
              <h3 className="text-3xl font-serif">Por que ir com a <br/><span className="text-paradise-orange">Paradise?</span></h3>
              
              <div className="space-y-12">
                {[
                  { icon: Users, title: "Guia Especialista", desc: "Conhecimento que transforma passeios em vivências." },
                  { icon: Shield, title: "Segurança Total", desc: "Suporte logístico e humano em cada passo do roteiro." },
                  { icon: Info, title: "Roteiros Curados", desc: "Curadoria minuciosa para evitar o óbvio e o comum." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                      <item.icon size={22} className="text-paradise-orange" />
                    </div>
                    <div>
                      <h5 className="font-bold text-lg mb-2">{item.title}</h5>
                      <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="pt-10 border-t border-white/10">
                <Button 
                  onClick={() => window.open(whatsappLink, "_blank")}
                  className="w-full bg-paradise-orange hover:bg-paradise-orange/90 text-white font-bold py-8 rounded-3xl transition-all shadow-xl border-none"
                >
                  Consultar Disponibilidade
                </Button>
              </div>
            </div>

            {/* Navigation Card */}
            <div className="p-12 bg-white/5 border border-white/10 rounded-[4rem] text-center space-y-8">
              <h4 className="text-xl font-serif">Deseja explorar <br/>outros horizontes?</h4>
              <Button asChild variant="link" className="text-paradise-orange font-bold text-lg hover:no-underline flex items-center justify-center gap-2 group">
                <Link to="/roteiros">Ver Calendário Completo <ChevronRight className="group-hover:translate-x-1 transition-transform" /></Link>
              </Button>
            </div>
          </aside>
        </div>

        {/* Bottom Navigation */}
        <div className="mt-40 pt-16 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-12">
          <Link to="/">
            <Button variant="ghost" className="text-slate-400 hover:text-white gap-3 px-10 py-7 rounded-full group text-lg">
              <ArrowLeft size={24} className="group-hover:-translate-x-2 transition-transform" />
              VOLTAR AO INÍCIO
            </Button>
          </Link>
          
          <div className="flex items-center gap-6">
            <span className="text-slate-600 font-bold uppercase tracking-widest text-sm">Compartilhe esta jornada:</span>
            <div className="flex gap-4">
              {['WhatsApp', 'Instagram'].map(social => (
                <div key={social} className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all cursor-pointer text-xs font-bold">
                  {social === 'WhatsApp' ? 'WA' : 'IG'}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default DestinationLandingPage;
