import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, ArrowUpRight } from "lucide-react";
import { useState } from "react";

const testimonials = [
  {
    id: 1,
    author: "Gina with friends",
    authorImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop",
    accommodation: "Bubble Family - House type",
    accommodationImage: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=150&h=150&fit=crop",
    stars: 5,
    date: "July 2023",
    title: "An unforgettable experience!",
    text: "The bubble house was amazing. Seeing the stars from bed was magical. Great service and beautiful surroundings. We'll definitely come back next summer."
  },
  {
    id: 2,
    author: "Marco & Sofia",
    authorImage: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop",
    accommodation: "Luxury Safari Tent",
    accommodationImage: "https://images.unsplash.com/photo-1533167649158-6d508895b680?w=150&h=150&fit=crop",
    stars: 5,
    date: "August 2023",
    title: "Perfect romantic getaway",
    text: "Everything was perfect. The tent was super comfortable and the view of the sunset was breathtaking. Highly recommended for couples."
  },
  {
    id: 3,
    author: "David Wilson",
    authorImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    accommodation: "Treehouse Suite",
    accommodationImage: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=150&h=150&fit=crop",
    stars: 5,
    date: "September 2023",
    title: "Unique and peaceful",
    text: "Being up in the trees was a childhood dream come true. The amenities were top-notch and the staff was incredibly helpful throughout our stay."
  },
  {
    id: 4,
    author: "Elena Rossi",
    authorImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
    accommodation: "Stargazer Dome",
    accommodationImage: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=150&h=150&fit=crop",
    stars: 5,
    date: "June 2023",
    title: "Simply magical",
    text: "The stargazer dome exceeded all expectations. Crystal clear views of the Milky Way. A truly premium glamping experience in every way."
  }
];

export const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const getVisibleIndices = () => {
    const prev = (currentIndex - 1 + testimonials.length) % testimonials.length;
    const nextIndex = (currentIndex + 1) % testimonials.length;
    const afterNext = (currentIndex + 2) % testimonials.length;
    return [prev, currentIndex, nextIndex, afterNext];
  };

  const visibleIndices = getVisibleIndices();

  return (
    <section className="relative w-full h-[800px] overflow-hidden flex flex-col justify-between py-20 px-8 lg:px-20">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=2070&auto=format&fit=crop")',
        }}
      >
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
      </div>

      {/* Header */}
      <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start gap-6">
        <h2 className="text-white text-4xl lg:text-5xl font-serif max-w-xl leading-tight" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          We are improving and really appreciate your feedback
        </h2>
        <a href="#" className="flex items-center gap-1 text-white text-sm uppercase tracking-widest font-semibold hover:underline">
          Leave a review <ArrowUpRight size={18} />
        </a>
      </div>

      {/* Carousel */}
      <div className="relative z-10 flex-grow mt-12 flex items-center justify-center overflow-visible">
        <div className="relative w-full max-w-7xl h-[450px] flex items-center justify-center">
          <AnimatePresence mode="popLayout">
            <div className="flex gap-6 items-center justify-center w-full px-4">
              {/* Desktop View (2 cards) or Mobile View (1 card) logic simplified by mapping */}
              <div className="hidden lg:flex gap-8 items-center justify-center w-full">
                {visibleIndices.map((idx, i) => {
                  const isMain = i === 1 || i === 2;
                  const testimonial = testimonials[idx];
                  
                  return (
                    <motion.div
                      key={`${idx}-${i}`}
                      initial={{ opacity: 0, scale: 0.9, x: 50 }}
                      animate={{ 
                        opacity: isMain ? 1 : 0.4, 
                        scale: isMain ? 1 : 0.9,
                        x: 0,
                        filter: isMain ? "blur(0px)" : "blur(4px)"
                      }}
                      exit={{ opacity: 0, scale: 0.9, x: -50 }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                      className={`relative shrink-0 w-[450px] bg-white rounded-[40px] p-10 shadow-2xl flex flex-col gap-6 ${!isMain ? 'pointer-events-none' : ''}`}
                    >
                      {/* Card Header */}
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-4">
                          <img src={testimonial.authorImage} alt={testimonial.author} className="w-14 h-14 rounded-full object-cover" />
                          <div className="flex flex-col">
                            <span className="font-bold text-slate-900">{testimonial.author}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex flex-col items-end">
                            <span className="text-xs text-slate-400 font-semibold">{testimonial.accommodation}</span>
                          </div>
                          <img src={testimonial.accommodationImage} alt={testimonial.accommodation} className="w-12 h-12 rounded-2xl object-cover" />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-2">
                          <div className="flex text-yellow-400">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} size={16} fill="currentColor" />
                            ))}
                          </div>
                          <span className="text-sm text-slate-400 font-medium">{testimonial.date}</span>
                        </div>
                        <h3 className="text-xl font-bold text-slate-900">"{testimonial.title}"</h3>
                        <p className="text-slate-600 leading-relaxed line-clamp-3">
                          {testimonial.text}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Mobile View */}
              <div className="lg:hidden flex items-center justify-center w-full">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  className="w-full max-w-sm bg-white rounded-[40px] p-8 shadow-2xl flex flex-col gap-6"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <img src={testimonials[currentIndex].authorImage} alt="" className="w-12 h-12 rounded-full object-cover" />
                      <span className="font-bold text-slate-900 text-sm">{testimonials[currentIndex].author}</span>
                    </div>
                    <img src={testimonials[currentIndex].accommodationImage} alt="" className="w-10 h-10 rounded-xl object-cover" />
                  </div>
                  <div className="flex flex-col gap-3">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                    </div>
                    <h3 className="font-bold text-slate-900">"{testimonials[currentIndex].title}"</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{testimonials[currentIndex].text}</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <button 
            onClick={prev}
            className="absolute -left-4 lg:left-0 z-20 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg text-slate-900 hover:scale-110 transition-transform"
          >
            <ChevronLeft size={24} />
          </button>
          <button 
            onClick={next}
            className="absolute -right-4 lg:right-0 z-20 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg text-slate-900 hover:scale-110 transition-transform"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="relative z-10 flex justify-center gap-2 mt-8">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`w-2 h-2 rounded-full transition-all ${currentIndex === i ? 'bg-white w-6' : 'bg-white/40'}`}
          />
        ))}
      </div>
    </section>
  );
};
