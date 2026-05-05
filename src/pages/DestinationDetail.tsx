import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Camera, Info, ArrowRight, ArrowLeft, Star, Shield, Users, Clock, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { itineraries } from "@/data/itineraries";
import { Footer } from "@/components/Footer";

const otherDestinations = itineraries.slice(0, 3).map(it => ({
  title: it.titulo,
  image: it.imagem,
  slug: it.slug
}));

const DestinationDetail = () => {
  const { slug } = useParams();
  const destination = itineraries.find(d => d.slug === slug) || itineraries[0];

  const whatsappLink = `https://wa.me/5581982296400?text=${encodeURIComponent(`Olá! Quero Reservar meu Lugar no Paraíso para o destino: ${destination.titulo}`)}`;

  return (
    <div className="min-h-screen bg-[#020617] text-white selection:bg-paradise-orange selection:text-white">
      {/* Hero Banner with Parallax-like effect */}
      <section className="relative h-[85vh] w-full overflow-hidden">
        <motion.div 
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img 
            src={destination.imagem} 
            alt={destination.titulo}
            className="w-full h-full object-cover"
          />
        </motion.div>
        
        {/* Advanced Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/40 via-transparent to-transparent" />
        
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-20">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <div className="flex items-center gap-2 mb-6 text-paradise-orange font-bold uppercase tracking-[0.3em] text-sm">
                <MapPin size={18} />
                {destination.local}
              </div>
              <h1 className="text-5xl md:text-8xl font-serif mb-8 leading-tight max-w-4xl">{destination.titulo}</h1>
              
              <div className="flex flex-wrap gap-6 mb-10">
                <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20">
                  <Calendar className="text-paradise-orange" size={20} />
                  <span className="font-semibold">{destination.inicio}</span>
                </div>
                <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20">
                  <Clock className="text-paradise-orange" size={20} />
                  <span className="font-semibold">{destination.duracao} Dias</span>
                </div>
              </div>

              <Button 
                onClick={() => window.open(whatsappLink, "_blank")}
                className="bg-paradise-orange hover:bg-paradise-orange/90 text-white font-bold px-10 py-8 rounded-full text-lg uppercase tracking-wider transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(243,146,0,0.3)] border-none"
              >
                Quero Reservar meu Lugar no Paraíso
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-6 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-24">
            {/* Story Section */}
            <section className="space-y-8">
              <div className="inline-block px-4 py-1 rounded-full bg-paradise-orange/10 border border-paradise-orange/20 text-paradise-orange text-xs font-bold uppercase tracking-widest">
                A Experiência
              </div>
              <h2 className="text-4xl md:text-5xl font-serif leading-snug">
                História e o <span className="text-paradise-orange italic">Brilho nos Olhos</span>
              </h2>
              <div className="prose prose-invert prose-lg max-w-none">
                <p className="text-xl text-slate-300 leading-relaxed font-light">
                  {destination.description}
                </p>
                {destination.history && (
                  <p className="text-slate-400 leading-relaxed mt-6">
                    {destination.history}
                  </p>
                )}
              </div>
            </section>

            {/* O que viveremos Section */}
            <section className="space-y-12">
              <h2 className="text-3xl font-serif flex items-center gap-4">
                <span className="w-12 h-px bg-paradise-orange"></span>
                O que viveremos
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {destination.highlights?.map((highlight, idx) => (
                  <motion.div 
                    key={idx}
                    whileHover={{ y: -5 }}
                    className="flex items-start gap-5 p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] group transition-all"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-paradise-orange/20 flex items-center justify-center shrink-0 group-hover:bg-paradise-orange transition-colors">
                      <Star className="text-paradise-orange group-hover:text-white transition-colors" size={24} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{highlight}</h4>
                      <p className="text-slate-400 text-sm leading-relaxed">Experiência exclusiva curada pela Paradise para garantir momentos inesquecíveis.</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Gallery Section */}
            <section className="space-y-12">
              <h3 className="text-3xl font-serif flex items-center gap-4">
                <Camera className="text-paradise-orange" />
                Galeria de Inspiração
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {destination.gallery?.map((img, idx) => (
                  <motion.div 
                    key={idx}
                    whileHover={{ scale: 1.02 }}
                    className={`rounded-[2rem] overflow-hidden cursor-pointer h-80 ${idx === 0 ? 'md:col-span-2 md:h-[500px]' : ''} border border-white/10 shadow-2xl`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover hover:opacity-80 transition-all duration-700" />
                  </motion.div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-16">
            {/* Diferenciais Section */}
            <div className="space-y-8 p-10 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[3rem] sticky top-32">
              <h3 className="text-2xl font-serif">Diferenciais <span className="text-paradise-orange">Paradise</span></h3>
              <div className="space-y-10">
                <div className="flex items-center gap-5">
                  <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center">
                    <Users size={18} className="text-paradise-orange" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm uppercase tracking-wider">Guia Especialista</h5>
                    <p className="text-xs text-slate-500">Conhecimento profundo do destino.</p>
                  </div>
                </div>
                <div className="flex items-center gap-5">
                  <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center">
                    <Shield size={18} className="text-paradise-orange" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm uppercase tracking-wider">Segurança Total</h5>
                    <p className="text-xs text-slate-500">Suporte 24h durante toda a viagem.</p>
                  </div>
                </div>
                <div className="flex items-center gap-5">
                  <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center">
                    <Info size={18} className="text-paradise-orange" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm uppercase tracking-wider">Roteiros Curados</h5>
                    <p className="text-xs text-slate-500">Cada detalhe planejado com amor.</p>
                  </div>
                </div>
              </div>
              
              <div className="pt-8 border-t border-white/10">
                <Button 
                  onClick={() => window.open(whatsappLink, "_blank")}
                  className="w-full bg-transparent hover:bg-white/5 text-white border border-white/20 font-bold py-6 rounded-2xl transition-all"
                >
                  Falar com Consultor
                </Button>
              </div>
            </div>

            {/* Other Destinations */}
            <div className="space-y-8 px-4">
              <h3 className="text-xl font-serif border-b border-white/10 pb-4">Próximos Destinos</h3>
              <div className="space-y-6">
                {otherDestinations.map((dest, idx) => (
                  <Link key={idx} to={`/destinos/${dest.slug}`} className="group flex items-center gap-6">
                    <div className="h-24 w-24 rounded-3xl overflow-hidden shrink-0 border border-white/10">
                      <img src={dest.image} alt={dest.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm group-hover:text-paradise-orange transition-colors line-clamp-2">{dest.title}</h4>
                      <div className="flex items-center gap-1 text-paradise-orange mt-2">
                        {[1, 2, 3, 4, 5].map(s => <Star key={s} size={12} fill="currentColor" />)}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Navigation Footer */}
        <footer className="mt-40 pt-16 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-10">
          <Link to="/roteiros">
            <Button variant="ghost" className="text-slate-400 hover:text-white gap-3 px-8 py-6 rounded-full group">
              <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
              VER TODOS OS ROTEIROS
            </Button>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-slate-500 text-sm font-bold uppercase tracking-widest">Compartilhar:</span>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors cursor-pointer">
                <span className="text-xs font-bold">WA</span>
              </div>
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors cursor-pointer">
                <span className="text-xs font-bold">IG</span>
              </div>
            </div>
          </div>
        </footer>
      </main>
      <Footer />
    </div>
  );
};

export default DestinationDetail;
