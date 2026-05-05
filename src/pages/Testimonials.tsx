import { Logo } from "@/components/Logo";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Star, Menu, X, User, MessageCircle, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import depoimentoCliente1 from "@/assets/depoimento-cliente-1.png";
import depoimentoCliente2 from "@/assets/depoimento-cliente-2.png";
import depoimentoCliente3 from "@/assets/depoimento-cliente-3.png";

const testimonials = [
  {
    id: 1,
    author: "Gina com amigos",
    authorImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop",
    accommodation: "Casa Bolha Família",
    accommodationImage: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=150&h=150&fit=crop",
    stars: 5,
    date: "Julho de 2023",
    title: "Uma experiência inesquecível!",
    text: "A casa bolha foi incrível. Ver as estrelas da cama foi mágico. Ótimo serviço e arredores lindos. Com certeza voltaremos no próximo verão."
  },
  {
    id: 2,
    author: "Marco & Sofia",
    authorImage: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop",
    accommodation: "Tenda Safari de Luxo",
    accommodationImage: "https://images.unsplash.com/photo-1533167649158-6d508895b680?w=150&h=150&fit=crop",
    stars: 5,
    date: "Agosto de 2023",
    title: "Refúgio romântico perfeito",
    text: "Tudo foi perfeito. A tenda era super confortável e a vista do pôr do sol era de tirar o fôlego. Altamente recomendado para casais que amam a natureza."
  },
  {
    id: 3,
    author: "David Wilson",
    authorImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    accommodation: "Suíte na Árvore",
    accommodationImage: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=150&h=150&fit=crop",
    stars: 5,
    date: "Setembro de 2023",
    title: "Único e tranquilo",
    text: "Estar nas árvores foi a realização de um sonho de infância. As comodidades eram de primeira e a equipe foi incrivelmente prestativa durante nossa estadia."
  },
  {
    id: 4,
    author: "Elena Rossi",
    authorImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
    accommodation: "Domo de Observação",
    accommodationImage: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=150&h=150&fit=crop",
    stars: 5,
    date: "Junho de 2023",
    title: "Simplesmente mágico",
    text: "O domo de observação superou todas as expectativas. Vistas cristalinas da Via Láctea. Uma experiência de glamping premium em todos os sentidos."
  },
  {
    id: 5,
    author: "Sarah Johnson",
    authorImage: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop",
    accommodation: "Cabana Eco",
    accommodationImage: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=150&h=150&fit=crop",
    stars: 5,
    date: "Maio de 2023",
    title: "Luxo ecológico",
    text: "Adorei o foco na sustentabilidade sem comprometer o luxo. O design é lindo e a energia do lugar é revigorante."
  },
  {
    id: 6,
    author: "Ricardo Oliveira",
    authorImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop",
    accommodation: "Bangalô Premium",
    accommodationImage: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=150&h=150&fit=crop",
    stars: 5,
    date: "Abril de 2023",
    title: "Serviço impecável",
    text: "A equipe da Paradise cuidou de cada detalhe. O roteiro foi muito bem planejado e os guias eram extremamente conhecedores da região."
  }
];

const TestimonialsPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-paradise-orange selection:text-white">
      {/* Navigation Header */}
      <header className="relative h-[40vh] min-h-[350px] flex flex-col overflow-hidden">
        {/* Background Image with Overlay */}
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ 
            backgroundImage: 'url("https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2066&auto=format&fit=crop")',
          }}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
        </div>

        {/* Navbar */}
        <nav className="relative z-50 flex items-center justify-between px-8 lg:px-12 py-6 max-w-[1600px] mx-auto w-full">
          <Logo />

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8 text-white/90">
            <Link to="/" className="hover:text-white text-sm font-semibold tracking-wider uppercase transition-colors">Início</Link>
            <Link to="/about" className="hover:text-white text-sm font-semibold tracking-wider uppercase transition-colors">Sobre Nós</Link>
            <Link to="/roteiros" className="hover:text-white text-sm font-semibold tracking-wider uppercase transition-colors">Roteiros</Link>
            <Link to="/blog" className="hover:text-white text-sm font-semibold tracking-wider uppercase transition-colors">Blog</Link>
          </div>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <Button className="bg-secondary hover:bg-secondary/90 text-white rounded-full px-8 py-6 text-sm font-bold tracking-wider uppercase transition-all shadow-lg">
              Reserve Agora
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="lg:hidden text-white p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 flex-grow flex flex-col items-center justify-center text-center px-6">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-secondary font-bold tracking-[0.2em] uppercase mb-4"
          >
            DEPOIMENTOS
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            A voz de quem <br className="hidden md:block" /> viaja com a Paradise
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/80 text-lg max-w-2xl px-4"
          >
            Sua satisfação é o que nos move há 33 anos. Confira as experiências reais de nossos clientes.
          </motion.p>
        </div>
      </header>

      {/* Testimonials Grid Section */}
      <section className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-[40px] p-8 shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col gap-6 border border-slate-100 h-full"
            >
              {/* Card Top: Author and Accommodation */}
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-slate-50 shadow-sm">
                    <img src={testimonial.authorImage} alt={testimonial.author} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-900 leading-tight">{testimonial.author}</span>
                    <span className="text-xs text-slate-400 font-semibold uppercase tracking-wide">{testimonial.date}</span>
                  </div>
                </div>
              </div>

              {/* Rating */}
              <div className="flex text-paradise-green">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
                ))}
              </div>

              {/* Review Content */}
              <div className="flex flex-col gap-3 flex-grow">
                <h3 className="text-xl font-extrabold text-slate-900 tracking-tight leading-tight">
                  "{testimonial.title}"
                </h3>
                <p className="text-slate-600 leading-relaxed text-sm">
                  {testimonial.text}
                </p>
              </div>

              {/* Accommodation Mini Tag */}
              <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-2xl mt-auto">
                <div className="w-10 h-10 rounded-xl overflow-hidden shadow-sm flex-shrink-0">
                  <img src={testimonial.accommodationImage} alt="" className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold leading-none mb-1">Acomodação</span>
                  <span className="text-xs text-slate-700 font-semibold line-clamp-1">{testimonial.accommodation}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Featured Client Photos */}
        <div className="mt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 space-y-4"
          >
            <span className="text-secondary font-bold tracking-[0.2em] uppercase block">NOSSAS VIAJANTES</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-slate-900" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Histórias que inspiram
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
              Mulheres que escolheram viver mais com a Paradise Turismo.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[depoimentoCliente1, depoimentoCliente2, depoimentoCliente3].map((img, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative rounded-[32px] overflow-hidden aspect-[4/5] shadow-xl group bg-white"
              >
                <img
                  src={img}
                  alt={`Depoimento de cliente Paradise Turismo ${idx + 1}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-24 bg-primary-dark rounded-[40px] p-12 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
          
          <div className="relative z-10 max-w-2xl mx-auto space-y-8">
            <h2 className="text-3xl md:text-5xl font-serif font-bold leading-tight" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Sua próxima história começa aqui
            </h2>
            <p className="text-white/70 text-lg">
              Queremos que sua experiência seja tão incrível quanto estas. Fale agora com nossos consultores especialistas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-secondary hover:bg-secondary/90 text-white rounded-full px-10 py-7 text-sm font-bold tracking-wider uppercase shadow-xl flex items-center gap-3 mx-auto sm:mx-0">
                <MessageCircle size={20} />
                FALE COM UM CONSULTOR
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TestimonialsPage;