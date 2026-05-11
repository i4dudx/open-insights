import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Logo } from "@/components/Logo";
import { ArrowRight, Plane, Globe, Star, Users, MapPin } from "lucide-react";

const DestinationsLandingPage = () => {
  const regions = [
    { name: "Océan Atlantique", image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800" },
    { name: "Océan Indien", image: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?auto=format&fit=crop&q=80&w=800" },
    { name: "Océan Pacifique", image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&q=80&w=800" },
    { name: "Mer des Caraïbes", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800" },
    { name: "Amérique Latine", image: "https://images.unsplash.com/photo-1589394815804-c140491fa13d?auto=format&fit=crop&q=80&w=800" },
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-[#1A1A1A]">
      {/* Navigation */}
      <nav className="flex items-center justify-center py-6 px-12 border-b border-gray-100">
        <div className="flex items-center gap-12 text-sm font-medium uppercase tracking-widest text-gray-600">
          <Link to="/" className="hover:text-[#FF7F50] transition-colors">Home</Link>
          <Link to="/destinos" className="hover:text-[#FF7F50] transition-colors">Territories</Link>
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
          alt="Airplane soaring over coastline" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-serif text-white mb-6"
          >
            Outre-mer Tourisme
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-white font-light mb-10 tracking-wide"
          >
            Le premier guide dédié aos territoires d'outre-mer
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Button className="bg-[#FF7F50] hover:bg-[#FF6347] text-white rounded-none px-10 py-7 text-sm font-bold tracking-[0.2em] uppercase transition-all shadow-xl">
              EN SAVOIR PLUS
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="max-w-[1400px] mx-auto px-6 py-20">
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {regions.map((region, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex flex-col items-center"
            >
              <div className="w-full aspect-[4/5] rounded-[2rem] overflow-hidden mb-4 shadow-lg">
                <img src={region.image} alt={region.name} className="w-full h-full object-cover transition-transform hover:scale-110 duration-500" />
              </div>
              <span className="text-sm font-bold uppercase tracking-widest text-gray-500">{region.name}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Info Section with Statistics */}
      <section className="max-w-[1400px] mx-auto px-6 py-20 flex flex-col lg:flex-row gap-16 items-center">
        <div className="w-full lg:w-1/2 relative">
          <div className="rounded-[3rem] overflow-hidden shadow-2xl aspect-[16/10]">
            <img 
              src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=1200" 
              alt="Tropical lagoon" 
              className="w-full h-full object-cover"
            />
          </div>
          {/* Circular Stats */}
          <div className="absolute top-8 -left-8 bg-white/90 backdrop-blur-md w-32 h-32 rounded-full flex items-center justify-center p-4 text-center shadow-xl border border-white/50">
            <span className="text-[10px] font-bold uppercase leading-tight">+3000000 de touristes par an</span>
          </div>
          <div className="absolute bottom-8 -right-8 bg-white/90 backdrop-blur-md w-32 h-32 rounded-full flex items-center justify-center p-4 text-center shadow-xl border border-white/50">
            <span className="text-[10px] font-bold uppercase leading-tight">+150 destinations de rêve</span>
          </div>
          <div className="absolute top-1/2 -right-4 -translate-y-1/2 bg-white/90 backdrop-blur-md w-28 h-28 rounded-full flex items-center justify-center p-4 text-center shadow-xl border border-white/50">
            <span className="text-[10px] font-bold uppercase leading-tight">100% Satisfaction</span>
          </div>
        </div>

        <div className="w-full lg:w-1/2 space-y-8">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-serif text-[#1A1A1A]">Vos prochaines escales</h2>
            <div className="w-20 h-1 bg-[#FF7F50]" />
          </div>
          
          <div className="space-y-6 text-gray-600 leading-relaxed">
            <div>
              <h3 className="text-xl font-bold text-[#1A1A1A] mb-2 uppercase tracking-wider">Guadeloupe</h3>
              <p>L'archipel aos mille visages vous attend avec ses plages de sable fin e sa nature luxuriante. Un véritable paradis ao cœur des Antilles.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#1A1A1A] mb-2 uppercase tracking-wider">Guyane</h3>
              <p>Une terre d'aventure et de biodiversité unique ao monde. Découvrez la forêt amazonienne et l'histoire fascinante de ce territoire sud-américain.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#1A1A1A] mb-2 uppercase tracking-wider">Martinique</h3>
              <p>L'île aos fleurs vous séduira par sa culture riche, sa gastronomie savoureuse et ses paysages volcaniques spectaculaires.</p>
            </div>
          </div>

          <Button className="bg-[#FF7F50] hover:bg-[#FF6347] text-white rounded-none px-10 py-7 text-sm font-bold tracking-[0.2em] uppercase">
            EN SAVOIR PLUS
          </Button>
        </div>
      </section>

      {/* Footer / CTA Section */}
      <footer className="relative bg-gradient-to-r from-[#0F172A] to-[#1E293B] py-32 px-6 overflow-hidden">
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center justify-between relative z-10">
          <div className="max-w-2xl space-y-8 text-center lg:text-left">
            <h2 className="text-5xl md:text-7xl font-bold text-white uppercase tracking-tighter leading-[0.9]">
              AUGMENTEZ VOTRE <br /> <span className="text-[#FF7F50]">VISIBILITÉ</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-lg mx-auto lg:mx-0 font-light">
              Rejoignez notre réseau de partenaires et présentez votre établissement à des milhares de voyageurs passionnés por les outre-mer.
            </p>
            <Button className="bg-[#FF7F50] hover:bg-[#FF6347] text-white rounded-none px-12 py-8 text-sm font-black tracking-[0.2em] uppercase transition-all shadow-2xl shadow-[#FF7F50]/20">
              JE PROPOSE MON ÉTABLISSEMENT
            </Button>
          </div>
          
          <div className="mt-16 lg:mt-0 relative">
            <motion.div
              initial={{ rotate: -10, scale: 0.9 }}
              whileInView={{ rotate: 0, scale: 1 }}
              transition={{ duration: 1, type: "spring" }}
              className="relative"
            >
              <img 
                src="https://images.unsplash.com/photo-1526600329881-9e2f6ae4f5ea?auto=format&fit=crop&q=80&w=600" 
                alt="Coconut and Hibiscus" 
                className="w-full max-w-md drop-shadow-[0_35px_35px_rgba(0,0,0,0.5)] relative z-20"
              />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#FF7F50]/20 rounded-full blur-[100px] z-10" />
            </motion.div>
          </div>
        </div>
        
        {/* World Map Background watermark */}
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none flex items-center justify-center mix-blend-overlay">
          <div 
            className="w-full h-full"
            style={{
              backgroundImage: `url('https://www.transparenttextures.com/patterns/gray-world-map.png')`,
              backgroundSize: '1200px',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
          />
        </div>
      </footer>
    </div>
  );
};

export default DestinationsLandingPage;