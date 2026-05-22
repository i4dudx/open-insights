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
  Calendar,
  Zap,
  Clock,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useMemo } from "react";
import { AnimatePresence } from "framer-motion";
import { Logo } from "@/components/Logo";
import { destinationsData } from "@/data/destinationsData";
import { Footer } from "@/components/Footer";
import { SEO } from "@/components/SEO";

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

const ItineraryDay = ({ item }: { item: { day: number; title: string; desc: string } }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-6 md:p-8 text-left"
      >
        <div className="flex items-center gap-6">
          <div className="flex-shrink-0 w-12 h-12 rounded-full border-2 border-green-500 flex items-center justify-center text-green-600 font-bold">
            {item.day}
          </div>
          <div>
            <div className="text-green-500 text-xs font-bold uppercase tracking-wider mb-1">
              DIA {item.day}
            </div>
            <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
            <p className="text-slate-400 text-sm mt-1">Clique para ver detalhes</p>
          </div>
        </div>
        <ChevronDown 
          className={`text-green-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} 
          size={24} 
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="px-6 md:px-8 pb-8"
          >
            <div className="pt-4 border-t border-slate-50 text-slate-600 leading-relaxed">
              {item.desc}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const faqData = [
  {
    question: "Como faço para reservar?",
    answer: "Você pode clicar no botão 'Quero meu roteiro' ou entrar em contato diretamente pelo nosso WhatsApp. Nossa equipe guiará você em todo o processo de reserva."
  },
  {
    question: "Quais são as formas de pagamento?",
    answer: "Aceitamos PIX, boleto bancário e cartões de crédito em até 12x (consulte condições de parcelamento)."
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

const DestinationDetail = () => {
  const { slug } = useParams();
  const destination = useMemo(() => destinationsData.find(d => d.slug === slug), [slug]);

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

  // Preços simulados baseados no tipo de destino (alguns exemplos)
  const getPrices = () => {
    if (slug?.includes('sao-joao')) return { original: "2.364", promo: "1.970" };
    if (slug?.includes('garanhuns')) return { original: "650", promo: "480" };
    if (slug?.includes('noronha')) return { original: "4.500", promo: "3.800" };
    if (slug?.includes('foz')) return { original: "3.500", promo: "2.999" };
    return { original: "1.200", promo: "890" };
  };

  const prices = getPrices();

  const handleWhatsApp = () => {
    window.open(`https://wa.me/5581982296400?text=Olá! Gostaria de saber mais sobre o roteiro: ${destination.title}`, "_blank");
  };

  const features = useMemo(() => {
    if (slug?.includes('foz')) {
      return [
        { icon: <Zap className="w-6 h-6" />, title: "Passagem Aérea", desc: "Recife-Foz-Recife voando Gol." },
        { icon: <ShieldCheck className="w-6 h-6" />, title: "Seguro Viagem", desc: "Cobertura total inclusa." },
        { icon: <Info className="w-6 h-6" />, title: "Hospedagem", desc: "Hotel Viale Iguaçu com café." },
        { icon: <CheckCircle2 className="w-6 h-6" />, title: "Brinde", desc: "Bolsa exclusiva Paradise." }
      ];
    }
    return [
      { icon: <Map className="w-6 h-6" />, title: "Roteiro Completo", desc: "Acesso ao guia detalhado em PDF." },
      { icon: <ShieldCheck className="w-6 h-6" />, title: "Seguro Viagem", desc: "Cobertura total durante a expedição." },
      { icon: <Headphones className="w-6 h-6" />, title: "Suporte VIP", desc: "Atendimento 24h via WhatsApp." },
      { icon: <CheckCircle2 className="w-6 h-6" />, title: "Guia Bilíngue", desc: "Especialista em cultura local." }
    ];
  }, [slug]);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
      <SEO 
        title={destination.title}
        description={destination.description}
        ogImage={destination.heroImage}
        ogType="article"
      />
      {/* Navbar Minimalista */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent px-6 py-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Logo />
          <Button 
            onClick={handleWhatsApp}
            className="bg-gradient-to-r from-cyan-400 to-blue-600 text-white rounded-full px-8 py-6 text-sm font-bold border-none hidden sm:flex hover:scale-105 transition-all shadow-lg shadow-blue-500/20"
          >
            Falar com Especialista
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={destination.heroImage} 
            alt={destination.title}
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent" />
        </div>
        
        <div className="container relative z-10 mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-2 mb-6 text-blue-400 font-bold uppercase tracking-widest text-xs">
              <Zap size={16} fill="currentColor" />
              Expedição Paradise 2026/27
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
                className="bg-gradient-to-r from-cyan-400 to-blue-600 text-white rounded-full px-10 py-7 text-lg font-bold shadow-xl shadow-blue-500/20 hover:scale-105 transition-all border-none"
              >
                Quero meu roteiro
              </Button>
              <Button 
                variant="outline"
                className="bg-white/10 backdrop-blur-md border border-white/40 text-white rounded-full px-10 py-7 text-lg font-bold hover:bg-white/20 transition-all"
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
              <div className="space-y-6 mb-8">
                {destination.history.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="text-slate-600 text-lg leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="space-y-4">
                {destination.highlights.map((h, i) => (
                  <div key={i} className="flex items-center gap-3 text-slate-800 font-bold">
                    <CheckCircle2 className="text-blue-500" />
                    {h}
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl">
                <img src={destination.gallery[0] || destination.heroImage} alt={destination.title} className="w-full h-full object-cover" />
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

      {/* Detalhes de Embarque */}
      {slug?.includes('sao-joao') && (
        <section className="py-24 bg-white border-t border-slate-100">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto bg-slate-50 rounded-[2.5rem] p-8 md:p-12 border border-slate-100">
              <div className="flex flex-col md:flex-row gap-12 items-center">
                <div className="w-full md:w-1/3 text-center md:text-left">
                  <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-6 mx-auto md:mx-0 shadow-lg shadow-blue-500/20">
                    <Clock size={32} />
                  </div>
                  <h2 className="text-3xl font-serif font-bold text-slate-900 mb-4">Embarque</h2>
                  <p className="text-slate-500">Confira os horários e locais exatos para não perder nossa partida.</p>
                </div>
                <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    { time: "06:00h", location: "EXTRA DE CANDEIAS" },
                    { time: "06:15h", location: "MAC DONALDS DE PIEDADE" },
                    { time: "06:30h", location: "PRACINHA DE BOA VIAGEM" },
                    { time: "07:00h", location: "PRAÇA DO DERBY – SUBWAY" }
                  ].map((item, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4 group hover:border-blue-200 transition-colors">
                      <div className="text-blue-600 font-bold text-lg whitespace-nowrap">{item.time}</div>
                      <div className="w-px h-8 bg-slate-100" />
                      <div className="text-slate-700 font-bold text-sm leading-tight uppercase tracking-tight">{item.location}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* O que está incluso */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-6">O que está incluso</h2>
            <p className="text-slate-500 max-w-xl mx-auto">Tudo o que você precisa para uma viagem sem preocupações e cheia de descobertas.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((item, idx) => (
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

      {/* Seção de Preços (Pricing) */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-green-50 text-green-600 text-xs font-bold tracking-[0.2em] uppercase">
              INVESTIMENTO
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-6 mb-4">
              Uma viagem completa por um valor incrível
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Confira abaixo as opções disponíveis para você embarcar com a gente!
            </p>
            <div className="max-w-4xl mx-auto mt-12 border-t border-slate-100"></div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto bg-emerald-500 rounded-[2.5rem] p-8 md:p-12 shadow-2xl shadow-emerald-500/20"
          >
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-left">
                <h3 className="text-white text-3xl md:text-5xl font-bold">
                  Pacote completo
                </h3>
              </div>

              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="text-center md:text-right text-white">
                  <span className="text-sm font-medium opacity-80 block mb-1">por pessoa</span>
                  <div className="flex items-baseline justify-center md:justify-end gap-1">
                    <span className="text-xl font-bold">R$</span>
                    <span className="text-5xl md:text-6xl font-bold tracking-tight">
                      {prices.promo},00
                    </span>
                  </div>
                  {slug?.includes('sao-joao') && (
                    <span className="text-[10px] md:text-xs font-bold mt-2 block opacity-90 uppercase tracking-wider">
                      em até 12 parcelas de R$197,00 nos cartões de crédito
                    </span>
                  )}
                  {slug?.includes('foz') && (
                    <span className="text-[10px] md:text-xs font-bold mt-2 block opacity-90 uppercase tracking-wider">
                      Sinal de R$499,00 + 10x R$250,00 nos cartões de crédito
                    </span>
                  )}
                </div>

                <Button 
                  onClick={handleWhatsApp}
                  className="bg-white text-slate-900 hover:bg-slate-50 rounded-full px-10 py-8 text-xl font-bold shadow-xl transition-all hover:scale-105 border-none"
                >
                  Reservar agora
                </Button>
              </div>
            </div>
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
            {destination.gallery.slice(0, 3).map((img, idx) => (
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

      {/* Roteiro de Viagem Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-green-50 text-green-600 text-xs font-bold tracking-widest uppercase mb-4">
              ROTEIRO
            </span>
            <h2 className="text-4xl font-serif font-bold text-slate-900 mb-4">Como será nossa viagem</h2>
            <p className="text-slate-400">Clique nos dias abaixo para conferir os detalhes.</p>
          </div>

          <div className="max-w-4xl mx-auto flex flex-col gap-4">
            {slug?.includes('sao-joao') ? (
              [
                { day: 1, title: "RECIFE - INGÁ - ALAGOA GRANDE", desc: "Visita ao Sítio Arqueológico da Pedra do Ingá e Memorial do Cuscuz com forró pé de serra. Acomodação na Pousada do Pandeiro em Alagoa Grande." },
                { day: 2, title: "AREIA E ZEZA DA PÁ VIRADA", desc: "Tour cultural em Areia (Engenho Triunfo, Casa do Doce). À noite, forró pé de serra na Casa Zeza da Pá Virada com jantar incluso." },
                { day: 3, title: "BANANEIRAS E BORBOREMA", desc: "Passeio em Bananeiras na Jardineira do Forró. À tarde, São João vespertino em Borborema com festival de quadrilha." },
                { day: 4, title: "CAMPINA GRANDE", desc: "Tour na Jardineira do Forró em Alagoa Grande. À tarde e noite, a magia do São João na Vila Sítio São João e no Parque do Povo." },
                { day: 5, title: "GALANTE E RETORNO", desc: "Visita ao polo tradicional de Galante. Partida para Recife às 15h com chegada prevista às 20h." }
              ].map((item, idx) => (
                <ItineraryDay key={idx} item={item} />
              ))
            ) : slug?.includes('foz') ? (
              [
                { day: 1, title: "CHEGADA E MARCO DAS 3 FRONTEIRAS", desc: "Chegada em Foz do Iguaçu, check-in no hotel. À tarde, visita ao Marco das 3 Fronteiras (Brasil) seguido de jantar." },
                { day: 2, title: "ITAIPU, PARAGUAI E TEMPLO BUDISTA", desc: "Visita à Itaipu Binacional, compras no Paraguai em Ciudad del Este e Templo Budista. À noite, opcional Jantar Show na Rafain Churrascaria." },
                { day: 3, title: "CATARATAS, AVES E MUSEU", desc: "Visita ao Museu de Cera, Parque das Aves, Macuco Safari e Cataratas do Iguaçu (lado brasileiro)." },
                { day: 4, title: "ARGENTINA E PUERTO IGUAZU", desc: "Manhã livre. À tarde, tour em Puerto Iguazu (Argentina), Duty Free, Marco das 3 Fronteiras argentino, feirinha e jantar na Argentina." },
                { day: 5, title: "RETORNO", desc: "Café da manhã no hotel e transfer para o aeroporto para embarque de retorno às 14:20h." }
              ].map((item, idx) => (
                <ItineraryDay key={idx} item={item} />
              ))
            ) : (
              [
                { day: 1, title: "EMBARQUE E PARTIDA", desc: "Encontro do grupo no ponto combinado para início da nossa jornada. Teremos paradas técnicas para lanches e conforto durante o trajeto." },
                { day: 2, title: "CHEGADA E CITY TOUR", desc: "Chegada ao destino, check-in no hotel e início do nosso tour guiado pelos principais pontos históricos e culturais da região." },
                { day: 3, title: "EXPERIÊNCIA EXCLUSIVA", desc: "Dia dedicado às atividades principais do pacote, com acessos VIP e momentos únicos preparados pela equipe Paradise." },
                { day: 4, title: "RETORNO", desc: "Café da manhã no hotel, tempo livre para compras de lembranças e início da nossa viagem de volta com o coração cheio de memórias." }
              ].map((item, idx) => (
                <ItineraryDay key={idx} item={item} />
              ))
            )}
          </div>
          
          {slug?.includes('foz') && (
            <div className="max-w-4xl mx-auto mt-12 p-8 bg-blue-50 rounded-[2rem] border border-blue-100">
              <h3 className="text-2xl font-serif font-bold text-blue-900 mb-4 flex items-center gap-2">
                <Star className="text-blue-600 fill-blue-600" size={24} />
                Opcional: Rafain Churrascaria Show
              </h3>
              <p className="text-blue-800 text-sm leading-relaxed mb-4">
                Uma casa tradicional de Foz do Iguaçu que funciona desde 1959. Oferece um grandioso espetáculo artístico de música e dança, aliado a um saboroso churrasco de carnes nobres.
              </p>
              <p className="text-blue-800 text-sm leading-relaxed">
                O show latino-americano contempla o maior número de danças nacionais apresentadas em um jantar, com uma viagem pela cultura e o folclore de nove países. Inclui jantar, sobremesas, bebidas e transporte.
              </p>
            </div>
          )}
          
          {slug?.includes('foz') && (
            <div className="max-w-4xl mx-auto mt-8 p-6 bg-amber-50 rounded-2xl border border-amber-100">
              <div className="flex gap-4">
                <Info className="text-amber-600 shrink-0" size={24} />
                <p className="text-amber-800 text-sm leading-relaxed">
                  <strong>OBS:</strong> OS INGRESSOS DE PARQUES, DAS CATARATAS DO IGUAÇU, DA USINA ITAIPU BINACIONAL, MUSEUS, MACUCO SAFARI, ENTRE OUTROS NÃO ESTÃO INCLUSOS NA PROGRAMAÇÃO! DEVEM SER ADQUIRIDOS NOS LOCAIS DE VISITAÇÃO DE FORMA INDIVIDUAL.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-6">O que dizem nossos viajantes</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Alzenir Nascimento", text: "Sou cliente da Paradise Turismo há alguns anos, sempre realizando viagens nacionais e internacionais. Fico sempre muito satisfeita." },
              { name: "Antônio Percebão", text: "O item mais importante é a segurança que a Paradise Turismo nos proporciona. É top, é 10." },
              { name: "Fátima Silva", text: "Viajar com a Paradise Turismo é sinônimo de confiança, seriedade e credibilidade." }
            ].map((item, idx) => (
              <div key={idx} className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm text-center">
                <div className="flex justify-center gap-1 mb-6 text-yellow-400">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} fill="currentColor" />)}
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

      <Footer />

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
