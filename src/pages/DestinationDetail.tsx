import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  MapPin, 
  Star, 
  CheckCircle2, 
  ShieldCheck, 
  Map, 
  Headphones, 
  ChevronDown,
  ArrowRight,
  Plus,
  X,
  Send,
  Camera,
  Info,
  Calendar
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Logo } from "@/components/Logo";

const destinations = [
  {
    slug: "sao-joao-paraiba",
    title: "São João na Paraíba Ano VII",
    heroImage: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=2000",
    description: "O Maior São João do Mundo em Campina Grande é uma experiência inigualável de cultura, música e gastronomia nordestina. Durante o mês de junho, a cidade se transforma no epicentro da cultura popular brasileira.",
    fullContent: "O Maior São João do Mundo em Campina Grande é uma experiência inigualável de cultura, música e gastronomia nordestina. Durante o mês de junho, a cidade se transforma no epicentro da cultura popular brasileira. O coração da festa, onde as quadrilhas se apresentam e os grandes shows acontecem. Uma infraestrutura completa para receber turistas de todo o Brasil.",
    priceOriginal: "2.200",
    pricePromo: "1.850",
    features: [
      { icon: <Map className="w-6 h-6" />, title: "Roteiro Completo", desc: "Acesso ao guia detalhado em PDF." },
      { icon: <ShieldCheck className="w-6 h-6" />, title: "Seguro Viagem", desc: "Cobertura total durante a expedição." },
      { icon: <Headphones className="w-6 h-6" />, title: "Suporte VIP", desc: "Atendimento 24h via WhatsApp." },
      { icon: <CheckCircle2 className="w-6 h-6" />, title: "Guia Bilíngue", desc: "Especialista em cultura local." }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1514525253344-f814d074e01b?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    slug: "festival-inverno-garanhuns",
    title: "Festival de Inverno de Garanhuns",
    heroImage: "https://images.unsplash.com/photo-1514525253344-f814d074e01b?auto=format&fit=crop&q=80&w=2000",
    description: "O Festival de Inverno de Garanhuns (FIG) é um dos maiores eventos multiculturais do Brasil, unindo música, artes cênicas, literatura e gastronomia.",
    fullContent: "O Festival de Inverno de Garanhuns (FIG) é um dos maiores eventos multiculturais do Brasil, unindo música, artes cênicas, literatura e gastronomia no clima serrano de Pernambuco. Garanhuns, a Cidade das Flores, oferece um clima ameno e charmoso, ideal para apreciar as diversas manifestações artísticas do festival.",
    priceOriginal: "650",
    pricePromo: "480",
    features: [
      { icon: <Map className="w-6 h-6" />, title: "Passeios Inclusos", desc: "Visita aos Castelos de Pesqueira." },
      { icon: <ShieldCheck className="w-6 h-6" />, title: "Seguro Viagem", desc: "Segurança total em todo o trajeto." },
      { icon: <Headphones className="w-6 h-6" />, title: "Suporte Local", desc: "Equipe presente em Garanhuns." },
      { icon: <CheckCircle2 className="w-6 h-6" />, title: "Transporte VIP", desc: "Ônibus executivo climatizado." }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1514525253344-f814d074e01b?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1459749411177-042180ce6733?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    slug: "triunfo",
    title: "Triunfo: O Oásis do Sertão",
    heroImage: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&q=80&w=2000",
    description: "Localizada no ponto mais alto de Pernambuco, Triunfo encanta com seu clima serrano e arquitetura histórica.",
    fullContent: "Localizada no ponto mais alto de Pernambuco, Triunfo encanta com seu clima serrano, arquitetura histórica e o famoso Lago João Barbosa Sitônio. Desfrute de vistas panorâmicas da cidade através do teleférico que cruza o centro histórico.",
    priceOriginal: "1.100",
    pricePromo: "890",
    features: [
      { icon: <Map className="w-6 h-6" />, title: "Teleférico", desc: "Ingresso incluso para o passeio." },
      { icon: <ShieldCheck className="w-6 h-6" />, title: "Seguro Viagem", desc: "Tranquilidade garantida no sertão." },
      { icon: <Headphones className="w-6 h-6" />, title: "Guia Paradise", desc: "Acompanhamento especializado." },
      { icon: <CheckCircle2 className="w-6 h-6" />, title: "Hospedagem", desc: "Hotéis de categoria turística." }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    slug: "fernando-de-noronha",
    title: "Descubra Fernando de Noronha",
    heroImage: "https://images.unsplash.com/photo-1589903308904-1010c2294adc?auto=format&fit=crop&q=80&w=2000",
    description: "Fernando de Noronha é um arquipélago brasileiro no Oceano Atlântico, considerado um dos destinos mais deslumbrantes do planeta.",
    fullContent: "Fernando de Noronha é um arquipélago brasileiro no Oceano Atlântico, considerado um dos destinos mais deslumbrantes do planeta. Com praias de areia branca, águas cristalinas em tons de azul e verde, e uma fauna marinha exuberante, o arquipélago oferece uma experiênica única de ecoturismo e preservação ambiental.",
    priceOriginal: "4.500",
    pricePromo: "3.800",
    features: [
      { icon: <Map className="w-6 h-6" />, title: "Mergulho", desc: "Snorkeling nas águas cristalinas." },
      { icon: <ShieldCheck className="w-6 h-6" />, title: "Taxas Inclusas", desc: "Gestão das taxas de preservação." },
      { icon: <Headphones className="w-6 h-6" />, title: "Transfer VIP", desc: "Transporte exclusivo na ilha." },
      { icon: <CheckCircle2 className="w-6 h-6" />, title: "Passeio de Barco", desc: "Observação de golfinhos inclusa." }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1589903308904-1010c2294adc?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1516912481808-3406841bd33c?auto=format&fit=crop&q=80&w=800"
    ]
  }
];

const faqData = [
  {
    question: "Como faço para reservar?",
    answer: "Você pode clicar no botão 'Quero meu roteiro' ou entrar em contato diretamente pelo nosso WhatsApp. Nossa equipe guiará você em todo o processo de reserva."
  },
  {
    question: "Quais são as formas de pagamento?",
    answer: "Aceitamos PIX, boleto bancário e cartões de crédito em até 10x sem juros (dependendo do pacote)."
  },
  {
    question: "O seguro viagem está incluso?",
    answer: "Sim, todos os nossos pacotes incluem seguro viagem completo para sua total tranquilidade durante toda a expedição."
  },
  {
    question: "Posso cancelar minha reserva?",
    answer: "Sim, seguimos as normas da EMBRATUR para cancelamentos. Entre em contato conosco o quanto antes caso precise reagendar ou cancelar."
  }
];

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className="bg-white border border-slate-100 rounded-3xl p-6 lg:p-8 cursor-pointer shadow-sm transition-all duration-300 hover:shadow-md mb-4"
      onClick={() => setIsOpen(!isOpen)}
    >
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-slate-900 font-bold text-base lg:text-lg leading-tight">
          {question}
        </h3>
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center transition-transform duration-300">
          {isOpen ? <X className="text-slate-600 w-4 h-4" /> : <Plus className="text-slate-600 w-4 h-4" />}
        </div>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0, marginTop: 0 }}
            animate={{ height: "auto", opacity: 1, marginTop: 16 }}
            exit={{ height: 0, opacity: 0, marginTop: 0 }}
            className="overflow-hidden"
          >
            <p className="text-slate-500 text-sm lg:text-base leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const DestinationDetail = () => {
  const { slug } = useParams();
  const destination = destinations.find(d => d.slug === slug);

  if (!destination) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white text-slate-900 p-4">
        <h2 className="text-3xl font-serif mb-4">Destino não encontrado</h2>
        <Link to="/">
          <Button className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white border-none">Voltar para Início</Button>
        </Link>
      </div>
    );
  }

  const handleWhatsApp = () => {
    window.open(`https://wa.me/5581982296400?text=Olá! Gostaria de saber mais sobre o roteiro: ${destination.title}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
      {/* Navbar Minimalista */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Logo />
          <Button 
            onClick={handleWhatsApp}
            className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full px-6 text-sm font-bold border-none hidden sm:flex"
          >
            Falar com Especialista
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={destination.heroImage} 
            alt={destination.title}
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        
        <div className="container relative z-10 mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-2 mb-6 text-blue-400 font-bold uppercase tracking-widest text-xs">
              <MapPin size={16} />
              Expedição Exclusiva
            </div>
            <h1 className="text-5xl md:text-8xl font-serif text-white leading-tight mb-8">
              {destination.title}
            </h1>
            <p className="text-white/80 text-lg md:text-xl mb-10 max-w-xl leading-relaxed">
              {destination.description}
            </p>
            <div className="flex flex-wrap gap-4">
              <Button 
                onClick={handleWhatsApp}
                className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full px-10 py-7 text-lg font-bold shadow-xl shadow-blue-500/20 hover:scale-105 transition-all border-none"
              >
                Quero meu roteiro
              </Button>
              <Button 
                variant="outline"
                className="bg-white/10 backdrop-blur-md border-white/30 text-white rounded-full px-10 py-7 text-lg font-bold hover:bg-white/20"
                onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Explorar Roteiro
              </Button>
            </div>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        >
          <ChevronDown size={32} />
        </motion.div>
      </section>

      {/* Social Proof Bar */}
      <div className="bg-slate-50 border-y border-slate-100 py-6">
        <div className="container mx-auto px-6 flex flex-wrap items-center justify-center gap-8 md:gap-16">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {[1, 2, 3].map(i => (
                <img key={i} src={`https://i.pravatar.cc/100?u=user${i}`} className="w-10 h-10 rounded-full border-2 border-white" alt="Traveler" />
              ))}
            </div>
            <span className="text-slate-600 font-bold text-sm">Vendido para +1.000 viajantes</span>
          </div>
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />)}
            <span className="text-slate-600 font-bold text-sm ml-2">4.9/5 Avaliações</span>
          </div>
          <div className="hidden lg:flex items-center gap-3 text-slate-400 font-medium text-sm">
            <ShieldCheck size={18} className="text-blue-500" />
            Pagamento 100% Seguro
          </div>
        </div>
      </div>

      {/* About Destino */}
      <section id="about" className="py-24 lg:py-32">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4 block">Sobre o Destino</span>
              <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">Uma experiência autêntica que aquece o coração</h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                {destination.fullContent}
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-slate-800 font-bold">
                  <CheckCircle2 className="text-blue-500" />
                  Experiências culturais exclusivas
                </div>
                <div className="flex items-center gap-3 text-slate-800 font-bold">
                  <CheckCircle2 className="text-blue-500" />
                  Acompanhamento de guias experientes
                </div>
                <div className="flex items-center gap-3 text-slate-800 font-bold">
                  <CheckCircle2 className="text-blue-500" />
                  Conforto e segurança em cada detalhe
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl">
                <img src={destination.gallery[1] || destination.heroImage} alt="Travel" className="w-full h-full object-cover" />
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-3xl shadow-xl border border-slate-100 max-w-[200px] hidden sm:block">
                <div className="text-3xl font-serif text-blue-600 mb-1">98%</div>
                <div className="text-slate-500 text-xs font-bold uppercase tracking-wider leading-tight">Satisfação garantida dos nossos clientes</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* O que está incluso */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-6">O que está incluso</h2>
            <p className="text-slate-500 max-w-xl mx-auto">Tudo o que você precisa para uma viagem sem preocupações e cheia de descobertas.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {destination.features.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all group"
              >
                <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Oferta / Preço */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-xl mx-auto bg-white rounded-[3rem] p-8 md:p-12 shadow-[0_40px_80px_rgba(0,0,0,0.1)] border border-slate-100 relative overflow-hidden text-center"
          >
            {/* Best Seller Badge */}
            <div className="absolute top-6 right-6 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">
              Best Seller
            </div>
            
            <h3 className="text-2xl font-bold mb-2">Oferta Exclusiva</h3>
            <p className="text-slate-500 text-sm mb-10">Reserve agora e garanta sua vaga nesta expedição única.</p>
            
            <div className="mb-10">
              <span className="text-slate-400 line-through text-lg block mb-1">De R$ {destination.priceOriginal}</span>
              <div className="flex items-center justify-center gap-2">
                <span className="text-slate-900 text-2xl font-bold">R$</span>
                <span className="text-slate-900 text-6xl md:text-7xl font-serif leading-none tracking-tighter">{destination.pricePromo}</span>
              </div>
              <span className="text-slate-500 text-xs font-bold uppercase tracking-widest mt-4 block">por pessoa no pacote completo</span>
            </div>
            
            <Button 
              onClick={handleWhatsApp}
              className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-2xl py-8 text-xl font-bold shadow-2xl shadow-blue-500/30 hover:scale-[1.02] transition-all border-none"
            >
              Checkout via WhatsApp
            </Button>
            
            <p className="text-slate-400 text-[10px] uppercase font-bold tracking-[0.2em] mt-8 flex items-center justify-center gap-2">
              <ShieldCheck size={14} className="text-blue-500" />
              Garantia de 7 dias ou seu dinheiro de volta
            </p>
          </motion.div>
        </div>
      </section>

      {/* Galeria */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-6">Galeria do Roteiro</h2>
            <p className="text-slate-500 max-w-xl mx-auto">Vislumbres do que espera por você nesta jornada inesquecível.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {destination.gallery.map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="aspect-[4/3] rounded-3xl overflow-hidden shadow-lg group"
              >
                <img src={img} alt="Gallery" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-6">O que dizem nossos viajantes</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Alzenir Nascimento", text: "Sou cliente da Paradise Turismo há alguns anos, sempre realizando viagens nacionais e internacionais. Fico sempre muito satisfeita.", img: "https://i.pravatar.cc/100?u=a1" },
              { name: "Antônio Percebão", text: "O item mais importante é a segurança que a Paradise Turismo nos proporciona. É top, é 10.", img: "https://i.pravatar.cc/100?u=a2" },
              { name: "Fátima Silva", text: "Viajar com a Paradise Turismo é sinônimo de confiança, seriedade e credibilidade.", img: "https://i.pravatar.cc/100?u=a3" }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm text-center">
                <img src={item.img} className="w-16 h-16 rounded-full mx-auto mb-6 border-2 border-blue-100" alt={item.name} />
                <div className="flex justify-center gap-1 mb-4 text-yellow-400">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-slate-600 italic mb-6 leading-relaxed">"{item.text}"</p>
                <h4 className="font-bold text-slate-900">{item.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif mb-6">Perguntas Frequentes</h2>
              <p className="text-slate-500">Tire suas dúvidas antes de embarcar.</p>
            </div>
            <div>
              {faqData.map((item, idx) => (
                <FAQItem key={idx} question={item.question} answer={item.answer} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer Minimalista */}
      <footer className="py-20 border-t border-slate-100">
        <div className="container mx-auto px-6 text-center">
          <Logo />
          <p className="text-slate-400 text-sm mt-8 mb-8 max-w-lg mx-auto leading-relaxed">
            A Paradise Turismo é sua companheira de viagem definitiva, dedicada a criar jornadas inesquecíveis e experiências perfeitas desde 1993.
          </p>
          <div className="flex justify-center gap-4 mb-12">
            <Link to="/destinos">
              <Button variant="ghost" className="text-slate-600 font-bold hover:text-blue-600">Ver outros destinos</Button>
            </Link>
            <Link to="/blog">
              <Button variant="ghost" className="text-slate-600 font-bold hover:text-blue-600">Nosso blog</Button>
            </Link>
          </div>
          <div className="text-slate-300 text-[10px] font-bold uppercase tracking-[0.3em]">
            © 2024 Paradise Turismo. Todos os direitos reservados.
          </div>
        </div>
      </footer>

      {/* Floating CTA for Mobile */}
      <div className="fixed bottom-6 left-6 right-6 z-40 lg:hidden">
        <Button 
          onClick={handleWhatsApp}
          className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-2xl py-7 text-lg font-bold shadow-2xl border-none"
        >
          Quero meu roteiro
        </Button>
      </div>
    </div>
  );
};

export default DestinationDetail;
