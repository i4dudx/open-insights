import { Star, ArrowUpRight } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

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
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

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
          <Carousel
            opts={{
              align: "center",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4 lg:-ml-8">
              {testimonials.map((testimonial) => (
                <CarouselItem key={testimonial.id} className="pl-4 lg:pl-8 md:basis-1/2 lg:basis-[450px]">
                  <div className="bg-white rounded-[40px] p-10 lg:p-12 shadow-2xl h-full flex flex-col gap-8 min-h-[420px] relative overflow-hidden group transition-all duration-500">
                    {/* Blue accents */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:bg-primary/10 transition-colors" />
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-secondary/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-xl group-hover:bg-secondary/10 transition-colors" />

                    {/* Card Top: Author Initials */}
                    <div className="flex justify-between items-start relative z-10">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center border-2 border-primary/20 shadow-sm overflow-hidden">
                          <span className="text-primary font-bold text-xl">
                            {testimonial.author.charAt(0)}
                          </span>
                        </div>
                        <span className="font-bold text-slate-900 text-lg leading-tight">{testimonial.author}</span>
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
                </CarouselItem>
              ))}
            </CarouselContent>
            
            {/* Navigation Arrows */}
            <div className="absolute top-1/2 -translate-y-1/2 -left-4 lg:-left-20 z-20">
              <CarouselPrevious className="relative left-0 translate-y-0 w-14 h-14 bg-white hover:bg-white text-slate-900 shadow-xl border-none" />
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 -right-4 lg:-right-20 z-20">
              <CarouselNext className="relative right-0 translate-y-0 w-14 h-14 bg-white hover:bg-white text-slate-900 shadow-xl border-none" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
};