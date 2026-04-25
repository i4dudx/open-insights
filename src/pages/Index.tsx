import { Button } from "@/components/ui/button";
import { Play, Star, Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const Index = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen font-sans selection:bg-blue-500 selection:text-white bg-blue-950">
      {/* Hero Section */}
      <section className="relative min-h-[100vh] lg:min-h-[110vh] overflow-hidden flex flex-col">
        {/* Background Image & Overlay */}
        <motion.div 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <img
            src="https://images.unsplash.com/photo-1506929113674-bf464010178c?auto=format&fit=crop&q=80&w=2000"
            alt="Tropical Island Aerial"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-blue-950/90 via-blue-950/60 to-transparent mix-blend-multiply" />
          <div className="absolute inset-0 bg-blue-900/40 backdrop-blur-[2px]" />
        </motion.div>

        {/* Navbar */}
        <nav className="relative z-50 flex items-center justify-between px-6 py-8 max-w-7xl mx-auto w-full">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-white text-3xl font-extrabold tracking-tighter"
          >
            Travin<span className="text-blue-400">.</span>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-10">
            {["Home", "About Us", "Destinations", "Pages", "Blog", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                className="text-white/80 hover:text-white transition-colors text-sm font-semibold tracking-wide"
              >
                {item}
              </a>
            ))}
            <Button className="bg-gradient-to-r from-blue-600 to-blue-400 hover:from-blue-500 hover:to-blue-300 text-white rounded-full px-10 py-6 text-base font-bold transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(59,130,246,0.4)] border-none">
              Book Now
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden text-white p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>

        {/* Mobile Menu Overlay */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="lg:hidden absolute top-24 left-6 right-6 z-50 bg-blue-900/95 backdrop-blur-xl p-8 rounded-[2rem] border border-white/10 shadow-2xl"
          >
            <div className="flex flex-col gap-6 text-center">
              {["Home", "About Us", "Destinations", "Pages", "Blog", "Contact"].map((item) => (
                <a key={item} href="#" className="text-white text-lg font-semibold">{item}</a>
              ))}
              <Button className="bg-blue-600 w-full rounded-full py-7 text-lg">Book Now</Button>
            </div>
          </motion.div>
        )}

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-10 lg:pt-20 flex-grow">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 bg-blue-400/10 border border-blue-400/20 px-4 py-2 rounded-full mb-6">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                <span className="text-blue-400 font-bold tracking-[0.2em] text-[10px] lg:text-xs uppercase">
                  TRAVEL & TOUR BUSINESS
                </span>
              </div>
              
              <h1 className="text-5xl lg:text-8xl font-black text-white leading-[1] mb-8 tracking-tight">
                Great Tour & <br /> Journey <br /> 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-200 to-white">
                  Begins With Us !!
                </span>
              </h1>
              
              <p className="text-white/70 text-lg lg:text-xl mb-12 max-w-lg leading-relaxed font-medium">
                Unlock extraordinary experiences across the globe. We curate bespoke journeys that blend luxury, adventure, and cultural immersion.
              </p>
              
              <div className="flex flex-wrap gap-6 items-center">
                <div className="flex gap-4">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-10 py-8 text-lg font-extrabold transition-all hover:translate-y-[-4px] shadow-2xl shadow-blue-600/40">
                    Learn More
                  </Button>
                  <Button variant="outline" className="border-white/30 text-white bg-white/5 hover:bg-white/10 rounded-full px-10 py-8 text-lg font-extrabold backdrop-blur-md transition-all hover:translate-y-[-4px]">
                    Book Your Trip
                  </Button>
                </div>

                {/* Social Proof */}
                <div className="flex items-center gap-5 pt-4 lg:pt-0">
                  <div className="flex -space-x-3">
                    {[1, 2, 3, 4].map((i) => (
                      <img
                        key={i}
                        src={`https://i.pravatar.cc/150?u=traveler${i}`}
                        className="w-14 h-14 rounded-full border-[3px] border-blue-900 bg-blue-800 object-cover shadow-lg"
                        alt="User"
                      />
                    ))}
                    <div className="w-14 h-14 rounded-full border-[3px] border-blue-900 bg-blue-600 flex items-center justify-center text-white text-xs font-bold shadow-lg">
                      +2k
                    </div>
                  </div>
                  <div>
                    <p className="text-white font-extrabold text-base leading-tight">2.5K+ Happy Customers</p>
                    <div className="flex items-center gap-2">
                      <div className="flex text-yellow-400">
                        {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={16} fill="currentColor" strokeWidth={0} />)}
                      </div>
                      <span className="text-white/60 text-sm font-medium">Positive Reviews</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Central Visual Element (Three Images) - Positioned more carefully */}
        <div className="relative z-20 w-full max-w-6xl mx-auto px-6 mt-12 lg:-mt-20">
          <div className="flex items-end justify-center gap-6 lg:gap-12 translate-y-20 lg:translate-y-32">
            {/* Left Image */}
            <motion.div
              initial={{ opacity: 0, x: -50, rotate: -8 }}
              animate={{ opacity: 1, x: 0, rotate: -8 }}
              transition={{ delay: 0.6, duration: 1 }}
              className="w-[20%] aspect-[3/4] rounded-[2rem] overflow-hidden border-4 border-white/20 shadow-2xl hidden md:block group"
            >
              <img
                src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800"
                alt="Kyoto Temple"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </motion.div>

            {/* Center Main Image */}
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="relative w-full md:w-[35%] aspect-[4/5] rounded-[3rem] overflow-hidden border-[10px] border-white shadow-[0_40px_80px_-15px_rgba(0,0,0,0.6)] group"
            >
              <img
                src="https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&q=80&w=1200"
                alt="Adventure Couple"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <button className="absolute inset-0 m-auto w-24 h-24 bg-blue-600/90 backdrop-blur-sm rounded-full flex items-center justify-center text-white shadow-2xl transform transition-all hover:scale-110 hover:bg-blue-600 active:scale-95 group-hover:shadow-blue-600/50">
                <Play fill="white" size={36} className="ml-1" />
              </button>
            </motion.div>

            {/* Right Image */}
            <motion.div
              initial={{ opacity: 0, x: 50, rotate: 8 }}
              animate={{ opacity: 1, x: 0, rotate: 8 }}
              transition={{ delay: 0.7, duration: 1 }}
              className="w-[20%] aspect-[3/4] rounded-[2rem] overflow-hidden border-4 border-white/20 shadow-2xl hidden md:block group"
            >
              <img
                src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=800"
                alt="Paris"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Spacer for the overlapping images */}
      <div className="h-40 lg:h-64" />

      {/* Bottom Overlapping Card */}
      <div className="relative z-30 max-w-5xl mx-auto px-6 mb-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="bg-gradient-to-r from-blue-700 via-blue-600 to-blue-500 p-10 lg:p-16 rounded-[3.5rem] shadow-[0_30px_100px_-20px_rgba(37,99,235,0.4)] flex flex-col md:flex-row items-center justify-between gap-12 text-white border border-white/10"
        >
          <div className="flex-1 w-full">
            <CircularIndicator value={90} label="Best Experiences" description="Voted by 10k+ travelers" />
          </div>
          <div className="w-px h-24 bg-white/20 hidden md:block" />
          <div className="flex-1 w-full">
            <CircularIndicator value={85} label="Affordable Price" description="Best value for luxury" />
          </div>
        </motion.div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.1; transform: scale(1); }
          50% { opacity: 0.2; transform: scale(1.05); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
      `}} />
    </div>
  );
};

const CircularIndicator = ({ value, label, description }: { value: number; label: string; description: string }) => {
  const radius = 35;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="flex items-center gap-8 group">
      <div className="relative w-24 h-24 flex-shrink-0">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="48"
            cy="48"
            r={radius}
            fill="transparent"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="8"
          />
          <motion.circle
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset: offset }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 2, ease: "circOut" }}
            cx="48"
            cy="48"
            r={radius}
            fill="transparent"
            stroke="white"
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeLinecap="round"
            className="drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center text-xl font-black">
          {value}%
        </div>
      </div>
      <div>
        <h3 className="text-2xl lg:text-3xl font-black mb-1 group-hover:translate-x-1 transition-transform">{label}</h3>
        <p className="text-white/80 text-sm font-medium tracking-wide uppercase">{description}</p>
      </div>
    </div>
  );
};

export default Index;