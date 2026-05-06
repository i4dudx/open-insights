import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Search, Star, ChevronRight, Calendar, Clock, Users, Shield, Compass, Camera, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { destinationsData } from "@/data/destinationsData";
import { Logo } from "@/components/Logo";

const SkandiCard = ({ image, title, subtitle, price, rotate = 0, offsetX = 0, offsetY = 0, z = 1 }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    whileHover={{ y: -10, rotate: 0, zIndex: 50 }}
    style={{ transform: `translate(${offsetX}px, ${offsetY}px) rotate(${rotate}deg)`, zIndex: z }}
    className="relative w-64 bg-[#1e3a8a]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-3 shadow-2xl transition-all"
  >
    <div className="relative h-40 rounded-2xl overflow-hidden mb-3">
      <img src={image} alt={title} className="w-full h-full object-cover" />
      <div className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
        <Star size={14} className="text-white" />
      </div>
    </div>
    <div className="px-2 pb-2">
      <div className="flex items-center gap-1 mb-1">
        {[1,2,3,4,5].map(i => <Star key={i} size={10} className="text-paradise-orange fill-paradise-orange" />)}
      </div>
      <h4 className="text-white text-sm font-semibold truncate">{title}</h4>
      <p className="text-white/50 text-xs">{subtitle}</p>
      {price && <p className="text-white text-base font-bold mt-2">{price}</p>}
    </div>
  </motion.div>
);

const DestinationLandingPage = () => {
  const { slug } = useParams();
  const destination = destinationsData.find((d) => d.slug === slug);
  const others = destinationsData.filter((d) => d.slug !== slug);

  if (!destination) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white p-6 text-center">
        <h1 className="text-4xl font-serif mb-6">Destino não encontrado</h1>
        <Button asChild className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 py-6">
          <Link to="/">Voltar ao Início</Link>
        </Button>
      </div>
    );
  }

  const whatsappLink = `https://wa.me/5581982296400?text=${encodeURIComponent(`Olá! Quero Reservar meu Lugar no Paraíso para o destino: ${destination.title}`)}`;

  // Section card stacks
  const galleryStack = destination.gallery.slice(0, 5);
  const otherDestinations = others.slice(0, 5);

  return (
    <div className="min-h-screen bg-[#0a1430] text-white selection:bg-paradise-orange selection:text-white overflow-x-hidden font-sans">
      {/* Aurora gradient background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-paradise-blue/30 rounded-full blur-[180px] opacity-40" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-paradise-orange/20 rounded-full blur-[160px] opacity-30" />
      </div>

      <div className="relative z-10">
        {/* Navbar */}
        <nav className="flex items-center justify-between px-8 lg:px-16 py-6 max-w-[1600px] mx-auto">
          <Logo />
          <div className="hidden lg:flex items-center gap-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full px-8 py-3">
            <Link to="/" className="text-white/80 hover:text-white text-xs font-semibold uppercase tracking-wider">Início</Link>
            <Link to="/about" className="text-white/80 hover:text-white text-xs font-semibold uppercase tracking-wider">Sobre</Link>
            <Link to="/roteiros" className="text-white/80 hover:text-white text-xs font-semibold uppercase tracking-wider">Calendário</Link>
            <Link to="/blog" className="text-white/80 hover:text-white text-xs font-semibold uppercase tracking-wider">Blog</Link>
            <Link to="/contato" className="text-white/80 hover:text-white text-xs font-semibold uppercase tracking-wider">Contato</Link>
          </div>
          <Button onClick={() => window.open(whatsappLink, "_blank")} className="bg-primary hover:bg-primary/90 text-white rounded-full px-6 py-5 text-xs font-bold uppercase tracking-wider border-none">
            Reservar
          </Button>
        </nav>

        {/* HERO */}
        <section className="px-6 lg:px-16 max-w-[1600px] mx-auto pt-12 pb-32">
          <div className="grid lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: text */}
            <div className="lg:col-span-5 bg-[#0f1f4d]/60 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-10 lg:p-12 flex flex-col justify-between min-h-[560px]">
              <div className="space-y-6">
                <div className="flex items-center gap-2 text-paradise-orange text-xs font-bold uppercase tracking-[0.3em]">
                  <MapPin size={14} />
                  Paradise Expedições
                </div>
                <h1 className="text-5xl lg:text-6xl font-serif leading-tight tracking-tight">
                  Descubra o Brasil <br />
                  <span className="italic text-paradise-orange">com a Paradise</span>
                </h1>
                <p className="text-white/60 text-base leading-relaxed">
                  {destination.description}
                </p>
              </div>

              {/* Search-like CTA */}
              <div className="space-y-4 mt-10">
                <p className="text-white/40 text-xs uppercase tracking-widest font-bold">Garanta sua vaga</p>
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full p-2">
                  <div className="flex-1 px-4">
                    <p className="text-[10px] text-white/40 uppercase tracking-wider">Quando</p>
                    <p className="text-white text-sm font-semibold">{destination.date}</p>
                  </div>
                  <Button onClick={() => window.open(whatsappLink, "_blank")} className="rounded-full bg-primary hover:bg-primary/90 px-6 py-5 text-xs font-bold uppercase tracking-wider border-none">
                    <Search size={14} className="mr-2" /> Reservar
                  </Button>
                </div>
              </div>
            </div>

            {/* Right: image card */}
            <div className="lg:col-span-7 relative rounded-[2.5rem] overflow-hidden min-h-[560px] border border-white/5">
              <motion.img 
                initial={{ scale: 1.1 }} animate={{ scale: 1 }} transition={{ duration: 2 }}
                src={destination.heroImage} alt={destination.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-10">
                <h2 className="text-3xl md:text-4xl font-serif leading-tight">{destination.title}</h2>
                <p className="text-white/60 mt-2 text-sm">{destination.date}</p>
              </div>
            </div>
          </div>
        </section>

        {/* STATS / MAP */}
        <section className="px-6 lg:px-16 max-w-[1200px] mx-auto py-24 text-center relative">
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.04] pointer-events-none">
            <Compass size={500} className="text-white" strokeWidth={0.3} />
          </div>
          <div className="relative">
            <p className="text-7xl md:text-8xl font-serif text-paradise-orange italic">14<span className="text-white">+</span></p>
            <p className="text-white/40 mt-2 uppercase tracking-widest text-xs font-bold">expedições exclusivas</p>
          </div>
        </section>

        {/* GALLERY STACK — "O que viveremos" */}
        <section className="px-6 lg:px-16 max-w-[1600px] mx-auto py-24">
          <h2 className="text-4xl md:text-5xl font-serif text-center mb-20">O que viveremos</h2>
          <div className="relative h-[440px] flex items-center justify-center">
            <div className="absolute inset-0 flex items-center justify-center">
              {galleryStack.map((img, i) => {
                const positions = [
                  { x: -380, y: 20, r: -8, z: 1 },
                  { x: -190, y: -30, r: -3, z: 2 },
                  { x: 0, y: 0, r: 0, z: 5 },
                  { x: 190, y: -30, r: 3, z: 2 },
                  { x: 380, y: 20, r: 8, z: 1 },
                ];
                const p = positions[i] || positions[0];
                return (
                  <SkandiCard
                    key={i}
                    image={img}
                    title={destination.highlights[i] || destination.title}
                    subtitle={destination.date}
                    price={i === 2 ? "EXCLUSIVO" : null}
                    offsetX={p.x}
                    offsetY={p.y}
                    rotate={p.r}
                    z={p.z}
                  />
                );
              })}
            </div>
          </div>
          {/* mobile fallback */}
          <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-4 mt-12">
            {galleryStack.map((img, i) => (
              <div key={i} className="bg-[#1e3a8a]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-3">
                <img src={img} alt="" className="w-full h-40 object-cover rounded-2xl" />
                <h4 className="text-white text-sm font-semibold mt-2 px-2">{destination.highlights[i]}</h4>
              </div>
            ))}
          </div>
        </section>

        {/* DIFERENCIAIS — circular images timeline */}
        <section className="px-6 lg:px-16 max-w-[1400px] mx-auto py-24">
          <h2 className="text-4xl md:text-5xl font-serif text-center mb-20">Diferenciais Paradise</h2>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-12">
              {[
                { icon: Users, title: "Guia Especialista", desc: "Profissionais com profundo conhecimento cultural e logístico de cada destino.", img: destination.gallery[0] },
                { icon: Shield, title: "Segurança Total", desc: "Suporte 24h, transportes certificados e protocolos rigorosos para a sua tranquilidade.", img: destination.gallery[1] },
                { icon: Compass, title: "Roteiros Curados", desc: "Cada experiência é desenhada com exclusividade — fugimos do óbvio.", img: destination.gallery[2] || destination.gallery[0] },
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-6"
                >
                  <div className="w-24 h-24 rounded-full bg-paradise-orange/10 border-2 border-paradise-orange/40 shrink-0 flex items-center justify-center">
                    <item.icon size={36} className="text-paradise-orange" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1 border-l border-white/10 pl-6">
                    <div className="flex items-center gap-2 mb-2">
                      <item.icon size={16} className="text-paradise-orange" />
                      <h4 className="font-bold text-lg">{item.title}</h4>
                    </div>
                    <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="relative h-[500px] hidden lg:block">
              <div className="absolute top-0 left-12 w-48 h-48 rounded-full overflow-hidden border-4 border-black shadow-2xl">
                <img src={destination.gallery[0]} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="absolute top-32 right-0 w-56 h-56 rounded-full overflow-hidden border-4 border-black shadow-2xl">
                <img src={destination.heroImage} alt="" className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-0 left-24 w-40 h-40 rounded-full overflow-hidden border-4 border-black shadow-2xl">
                <img src={destination.gallery[1] || destination.gallery[0]} alt="" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* HISTÓRIA / DEPOIMENTO */}
        <section className="px-6 lg:px-16 max-w-[1400px] mx-auto py-24">
          <h2 className="text-4xl md:text-5xl font-serif text-center mb-20">A História do Destino</h2>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="bg-[#0f1f4d]/70 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-12 relative">
              <Quote className="absolute top-8 right-8 text-paradise-orange/30" size={48} />
              <div className="flex items-center gap-1 mb-6">
                {[1,2,3,4,5].map(i => <Star key={i} size={14} className="text-paradise-orange fill-paradise-orange" />)}
              </div>
              <p className="text-white/70 leading-relaxed text-lg italic font-light mb-8">
                "{destination.history}"
              </p>
              <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                <div className="w-12 h-12 rounded-full bg-paradise-orange flex items-center justify-center font-bold text-lg">P</div>
                <div>
                  <p className="font-bold">Equipe Paradise</p>
                  <p className="text-xs text-white/40">Curadoria de destinos</p>
                </div>
              </div>
            </div>
            <div className="rounded-[2.5rem] overflow-hidden h-[500px] border border-white/5">
              <img src={destination.heroImage} alt={destination.title} className="w-full h-full object-cover" />
            </div>
          </div>
        </section>

        {/* OUTRAS EXPEDIÇÕES — stack */}
        <section className="px-6 lg:px-16 max-w-[1600px] mx-auto py-24">
          <h2 className="text-4xl md:text-5xl font-serif text-center mb-4">Outras Expedições</h2>
          <p className="text-center text-white/50 mb-20">Continue explorando o calendário Paradise 2026/27</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 justify-items-center">
            {otherDestinations.map((d, i) => (
              <Link key={d.slug} to={`/expedicao/${d.slug}`}>
                <SkandiCard
                  image={d.heroImage}
                  title={d.title}
                  subtitle={d.date}
                  price={null}
                  rotate={[(i % 2 === 0 ? -2 : 2)][0]}
                />
              </Link>
            ))}
          </div>
          <div className="text-center mt-16">
            <Button asChild className="bg-primary hover:bg-primary/90 text-white rounded-full px-10 py-7 text-sm font-bold uppercase tracking-wider border-none">
              <Link to="/roteiros">Ver Calendário Completo <ChevronRight size={16} className="ml-2" /></Link>
            </Button>
          </div>
        </section>

        {/* FORM CTA */}
        <section className="px-6 lg:px-16 max-w-[1200px] mx-auto py-24">
          <div className="bg-[#0f1f4d]/70 backdrop-blur-xl border border-white/10 rounded-[3rem] p-12 lg:p-16 text-center">
            <p className="text-paradise-orange text-xs font-bold uppercase tracking-[0.3em] mb-6">Quero Reservar meu Lugar no Paraíso</p>
            <h2 className="text-4xl md:text-5xl font-serif mb-4">Pronto para embarcar?</h2>
            <p className="text-white/50 mb-10 max-w-xl mx-auto">Deixe seus dados e nosso especialista entra em contato com todas as informações.</p>
            <form 
              onSubmit={(e) => { e.preventDefault(); window.open(whatsappLink, "_blank"); }}
              className="max-w-2xl mx-auto grid sm:grid-cols-2 gap-4"
            >
              <Input placeholder="Seu Nome" className="bg-white/5 border-white/10 text-white placeholder:text-white/40 rounded-full px-6 py-6" />
              <Input placeholder="WhatsApp" className="bg-white/5 border-white/10 text-white placeholder:text-white/40 rounded-full px-6 py-6" />
              <Button type="submit" className="sm:col-span-2 bg-primary hover:bg-primary/90 text-white rounded-full py-7 text-sm font-bold uppercase tracking-wider border-none">
                Quero Reservar meu Lugar no Paraíso
              </Button>
            </form>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="px-6 lg:px-16 max-w-[1600px] mx-auto py-16 border-t border-white/10 mt-12">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="space-y-4">
              <Logo />
              <p className="text-white/40 text-sm">Curadoria de viagens premium pelo Brasil.</p>
            </div>
            <div>
              <p className="text-white font-bold uppercase text-xs tracking-widest mb-4">Navegação</p>
              <ul className="space-y-2 text-white/50 text-sm">
                <li><Link to="/" className="hover:text-white">Início</Link></li>
                <li><Link to="/about" className="hover:text-white">Sobre</Link></li>
                <li><Link to="/roteiros" className="hover:text-white">Calendário</Link></li>
                <li><Link to="/blog" className="hover:text-white">Blog</Link></li>
                <li><Link to="/contato" className="hover:text-white">Contato</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-white font-bold uppercase text-xs tracking-widest mb-4">Contato</p>
              <p className="text-white/50 text-sm">81 982296400</p>
              <p className="text-white/50 text-sm">contato@paradise.com</p>
            </div>
            <div>
              <p className="text-white font-bold uppercase text-xs tracking-widest mb-4">Reserva</p>
              <Button onClick={() => window.open(whatsappLink, "_blank")} className="w-full bg-paradise-orange hover:bg-paradise-orange/90 text-white rounded-full py-5 text-xs font-bold uppercase tracking-wider border-none">
                Falar no WhatsApp
              </Button>
            </div>
          </div>
          <p className="text-white/30 text-xs text-center mt-12">© 2026 Paradise Turismo</p>
        </footer>
      </div>
    </div>
  );
};

export default DestinationLandingPage;
