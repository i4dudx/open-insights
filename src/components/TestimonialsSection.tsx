import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, ArrowUpRight } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const testimonials = [
  {
    id: 1,
    author: "Alzenir Nascimento",
    stars: 5,
    date: "Cliente fiel",
    title: "Minha agência preferida",
    text: "Sou cliente da Paradise Turismo há alguns anos, sempre realizando, junto com meu esposo e com a minha família, viagens nacionais e internacionais. Fico sempre muito satisfeita com a acolhida dessa empresa."
  },
  {
    id: 2,
    author: "Antônio Percebão",
    stars: 5,
    date: "Viajante Paradise",
    title: "Segurança em primeiro lugar",
    text: "Turismo é viajar, sonhar com lugares lindos, renovar as experiências com novos amigos, e o item mais importante é a segurança que a Paradise Turismo nos proporciona. É top, é 10."
  },
  {
    id: 3,
    author: "Fátima Silva",
    stars: 5,
    date: "Viajante Paradise",
    title: "Confiança e credibilidade",
    text: "Viajar com a Paradise Turismo é sinônimo de confiança, seriedade e credibilidade. Se quiser fazer um turismo responsável, unindo cultura e lazer, você está no lugar certo."
  },
  {
    id: 4,
    author: "Maria Ceci",
    stars: 5,
    date: "Viajante há 25 anos",
    title: "Competência e alegria",
    text: "Empresa que viaja há mais de 25 anos. Destaca a competência, a seriedade, a segurança, a responsabilidade e a alegria do nosso amado Luiz Buarque. Não penso duas vezes nas escolhas dos roteiros."
  },
  {
    id: 5,
    author: "Zelma Aquino",
    stars: 5,
    date: "Família Paradise",
    title: "Atendimento de excelência",
    text: "O atendimento da Paradise Turismo é sempre de excelência. Gosto muito de fazer viagem com ela, pois eu tenho total confiança no serviço prestado. Falar da Paradise e de Lula é muito fácil."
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