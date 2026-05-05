import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, ArrowUpRight } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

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
  }
];

export const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const cardWidth = isMobile ? 320 : 450;
  const gap = 32;
  const containerWidth = isMobile ? cardWidth : (cardWidth * 2 + gap);

  return (
    <section className="relative w-full min-h-[850px] overflow-hidden flex flex-col pt-24 pb-16 px-6 lg:px-24">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-all duration-700"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2066&auto=format&fit=crop")',
        }}
      >
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Header Content */}
      <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center mb-16 gap-8">
        <h2 className="text-white text-4xl lg:text-6xl font-serif max-w-2xl leading-[1.1]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          Estamos melhorando e agradecemos muito pelo seu feedback
        </h2>
        <Link to="/depoimentos" className="flex items-center gap-2 text-white text-sm lg:text-base font-medium tracking-wider hover:opacity-80 transition-opacity border-b border-white/30 pb-1 group">
          Veja todos os depoimentos <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </Link>
      </div>

      {/* Carousel Container */}
      <div className="relative z-10 flex-grow flex items-center justify-center">
        <div className="relative w-full max-w-7xl">
          {/* Main Slider Area */}
          <div className="overflow-visible flex justify-center items-center">
            <div 
              className="flex gap-8 transition-transform duration-500 ease-out"
              style={{ 
                transform: `translateX(calc(50% - ${currentIndex * (cardWidth + gap) + (cardWidth + (isMobile ? 0 : gap/2)) / 2}px))`
              }}
            >
              {testimonials.map((testimonial, index) => {
                const isActive = index === currentIndex || (!isMobile && index === (currentIndex + 1) % testimonials.length);
                
                return (
                  <div
                    key={testimonial.id}
                    className="transition-all duration-500 shrink-0"
                    style={{ 
                      width: `${cardWidth}px`,
                      opacity: isActive ? 1 : 0.4,
                      filter: isActive ? "blur(0px)" : "blur(4px)",
                      transform: isActive ? "scale(1)" : "scale(0.92)"
                    }}
                  >
                    <div className="bg-white rounded-[40px] p-10 lg:p-12 shadow-2xl h-full flex flex-col gap-8 min-h-[420px]">
                      {/* Card Top: Author and Accommodation */}
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-slate-50 shadow-sm">
                            <img src={testimonial.authorImage} alt="" className="w-full h-full object-cover" />
                          </div>
                          <span className="font-bold text-slate-900 text-lg leading-tight">{testimonial.author}</span>
                        </div>
                        <div className="flex items-center gap-3 bg-slate-50/50 p-2 rounded-2xl">
                          <div className="flex flex-col items-end">
                            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold leading-none mb-1">Acomodação</span>
                            <span className="text-xs text-slate-700 font-semibold line-clamp-1">{testimonial.accommodation.split(' - ')[0]}</span>
                          </div>
                          <div className="w-11 h-11 rounded-xl overflow-hidden shadow-sm">
                            <img src={testimonial.accommodationImage} alt="" className="w-full h-full object-cover" />
                          </div>
                        </div>
                      </div>

                      {/* Card Middle: Rating and Date */}
                      <div className="flex flex-col gap-5">
                        <div className="flex items-center gap-3">
                          <div className="flex text-paradise-green">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} size={18} fill="currentColor" strokeWidth={0} />
                            ))}
                          </div>
                          <div className="h-1 w-1 rounded-full bg-slate-300" />
                          <span className="text-sm text-slate-400 font-semibold uppercase tracking-wide">{testimonial.date}</span>
                        </div>

                        {/* Card Bottom: Review Content */}
                        <div className="flex flex-col gap-3">
                          <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight leading-tight">
                            "{testimonial.title}"
                          </h3>
                          <p className="text-slate-600 leading-relaxed text-base">
                            {testimonial.text}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Navigation Arrows - Circular White, positioned at edges of center cards */}
          <div 
            className="absolute top-1/2 -translate-y-1/2 z-20 w-full flex justify-between pointer-events-none px-4"
            style={{ 
              maxWidth: isMobile ? '100%' : `${containerWidth + 80}px`,
              left: '50%',
              transform: 'translate(-50%, -50%)'
            }}
          >
            <button 
              onClick={prev}
              className="w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-xl text-slate-900 hover:scale-110 active:scale-95 transition-all pointer-events-auto"
              aria-label="Avaliação anterior"
            >
              <ChevronLeft size={28} />
            </button>
            <button 
              onClick={next}
              className="w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-xl text-slate-900 hover:scale-110 active:scale-95 transition-all pointer-events-auto"
              aria-label="Próxima avaliação"
            >
              <ChevronRight size={28} />
            </button>
          </div>
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="relative z-10 flex justify-center items-center gap-3 mt-12">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`transition-all duration-300 rounded-full h-2 ${
              currentIndex === i ? 'bg-white w-8' : 'bg-white/30 w-2 hover:bg-white/50'
            }`}
            aria-label={`Ir para o slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};