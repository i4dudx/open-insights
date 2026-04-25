import { Button } from "@/components/ui/button";
import { Play, Star, Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const Index = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen font-sans selection:bg-blue-500 selection:text-white">
      {/* Hero Section */}
      <section className="relative min-h-[100vh] lg:min-h-[110vh] overflow-hidden">
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1506929113674-bf464010178c?auto=format&fit=crop&q=80&w=2000"
            alt="Tropical Island"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-blue-950/60 to-transparent" />
          <div className="absolute inset-0 bg-blue-950/20" />
        </div>

        {/* Navbar */}
        <nav className="relative z-50 flex items-center justify-between px-6 py-6 max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-white text-3xl font-bold tracking-tighter"
          >
            Travin<span className="text-blue-400">.</span>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8">
            {["Home", "About Us", "Destinations", "Pages", "Blog", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                className="text-white/90 hover:text-white transition-colors text-sm font-medium"
              >
                {item}
              </a>
            ))}
            <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-8 py-6 text-base font-semibold transition-all hover:scale-105 active:scale-95 shadow-lg shadow-blue-600/20">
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
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden absolute top-20 left-6 right-6 z-50 bg-blue-950/95 backdrop-blur-md p-8 rounded-3xl border border-white/10"
          >
            <div className="flex flex-col gap-6 text-center">
              {["Home", "About Us", "Destinations", "Pages", "Blog", "Contact"].map((item) => (
                <a key={item} href="#" className="text-white text-lg font-medium">{item}</a>
              ))}
              <Button className="bg-blue-600 w-full rounded-full py-6">Book Now</Button>
            </div>
          </motion.div>
        )}

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-12 lg:pt-24 pb-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <span className="inline-block text-blue-400 font-bold tracking-widest text-sm mb-4 uppercase">
                TRAVEL & TOUR BUSINESS
              </span>
              <h1 className="text-5xl lg:text-7xl font-bold text-white leading-[1.1] mb-6">
                Great Tour & Journey <br /> 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-white">
                  Begins With Us !!
                </span>
              </h1>
              <p className="text-white/70 text-lg mb-10 max-w-lg leading-relaxed">
                Experience the world's most beautiful destinations with our premium curated travel packages. From tropical islands to historic wonders, your dream journey starts here.
              </p>
              
              <div className="flex flex-wrap gap-4 items-center">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-8 py-7 text-lg font-bold transition-all hover:translate-y-[-2px] shadow-xl shadow-blue-600/30">
                  Learn More
                </Button>
                <Button variant="outline" className="border-white/30 text-white bg-white/5 hover:bg-white/10 rounded-full px-8 py-7 text-lg font-bold backdrop-blur-sm transition-all">
                  Book Your Trip
                </Button>

                {/* Social Proof for Mobile (In-line) or Desktop (Right) */}
                <div className="flex items-center gap-4 ml-0 lg:ml-6 mt-6 lg:mt-0">
                  <div className="flex -space-x-4">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <img
                        key={i}
                        src={`https://i.pravatar.cc/100?u=${i}`}
                        className="w-12 h-12 rounded-full border-2 border-blue-950 bg-blue-900 object-cover"
                        alt="User"
                      />
                    ))}
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">2.5K+ Happy Customers</p>
                    <div className="flex items-center gap-1">
                      <div className="flex text-yellow-400">
                        {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={14} fill="currentColor" />)}
                      </div>
                      <span className="text-white/60 text-xs">Positive Reviews</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column - Visual Elements */}
            <div className="relative hidden lg:block h-[500px]">
              {/* This space is left for the floating elements and visual balance */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="absolute right-0 top-0 w-[400px] h-[400px] rounded-full border border-white/10 animate-pulse-slow"
              />
            </div>
          </div>

          {/* Central Visual Element (Three Images) */}
          <div className="absolute left-1/2 -translate-x-1/2 bottom-[10%] lg:bottom-[-5%] w-full max-w-5xl z-20 px-6">
            <div className="flex items-end justify-center gap-4 lg:gap-8">
              {/* Left Side Image */}
              <motion.div
                initial={{ opacity: 0, y: 50, rotate: -5 }}
                animate={{ opacity: 1, y: 0, rotate: -5 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="w-1/4 aspect-[3/4] rounded-3xl overflow-hidden border-4 border-white/10 shadow-2xl hidden md:block"
              >
                <img
                  src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=400"
                  alt="Temple"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                />
              </motion.div>

              {/* Center Main Image */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="relative w-full md:w-1/3 aspect-[4/5] rounded-[40px] overflow-hidden border-8 border-white shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] group"
              >
                <img
                  src="https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&q=80&w=800"
                  alt="Couple adventuring"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <button className="absolute inset-0 m-auto w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-xl transform transition-transform group-hover:scale-110 active:scale-90">
                  <Play fill="white" size={32} className="ml-1" />
                </button>
              </motion.div>

              {/* Right Side Image */}
              <motion.div
                initial={{ opacity: 0, y: 50, rotate: 5 }}
                animate={{ opacity: 1, y: 0, rotate: 5 }}
                transition={{ delay: 0.7, duration: 0.8 }}
                className="w-1/4 aspect-[3/4] rounded-3xl overflow-hidden border-4 border-white/10 shadow-2xl hidden md:block"
              >
                <img
                  src="https://images.unsplash.com/photo-1511739001486-6bfe10ce7403?auto=format&fit=crop&q=80&w=400"
                  alt="Eiffel Tower"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Overlapping Section */}
      <div className="relative z-30 max-w-4xl mx-auto px-6 -mt-20 lg:-mt-24 mb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="bg-gradient-to-r from-blue-700 to-blue-500 p-8 lg:p-12 rounded-[2.5rem] shadow-2xl flex flex-col md:flex-row items-center justify-around gap-8 text-white"
        >
          <CircularIndicator value={90} label="Best Experiences" />
          <div className="w-px h-16 bg-white/20 hidden md:block" />
          <CircularIndicator value={85} label="Affordable Price" />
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

const CircularIndicator = ({ value, label }: { value: number; label: string }) => {
  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="flex items-center gap-6">
      <div className="relative w-20 h-20">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="40"
            cy="40"
            r={radius}
            fill="transparent"
            stroke="rgba(255,255,255,0.2)"
            strokeWidth="6"
          />
          <motion.circle
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ delay: 1.5, duration: 2, ease: "easeOut" }}
            cx="40"
            cy="40"
            r={radius}
            fill="transparent"
            stroke="white"
            strokeWidth="6"
            strokeDasharray={circumference}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center text-lg font-bold">
          {value}%
        </div>
      </div>
      <div>
        <h3 className="text-xl font-bold">{label}</h3>
        <p className="text-white/70 text-sm">Quality Guaranteed</p>
      </div>
    </div>
  );
};

export default Index;