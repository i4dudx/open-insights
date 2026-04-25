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
              <Button className="bg-gradient-to-r from-blue-600 to-blue-400 w-full rounded-full py-7 text-lg shadow-[0_0_15px_rgba(59,130,246,0.3)]">Book Now</Button>
            </div>
          </motion.div>
        )}

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 pt-10 lg:pt-16 flex-grow flex flex-col justify-center">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="max-w-[600px]"
            >
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full mb-8">
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                <span className="text-blue-200 font-bold tracking-[0.2em] text-[10px] lg:text-xs uppercase">
                  EXPLORE THE WORLD WITH US
                </span>
              </div>
              
              <h1 className="text-5xl lg:text-8xl font-black text-white leading-[0.95] mb-8 tracking-tighter">
                Discover Your <br /> 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-blue-100 to-white">
                  Next Adventure
                </span>
              </h1>
              
              <p className="text-white/80 text-lg lg:text-xl mb-12 max-w-[500px] leading-relaxed font-medium">
                Experience the world's most beautiful destinations with our curated premium travel packages.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
                <div className="flex gap-4">
                  <Button className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white rounded-full px-10 py-8 text-lg font-extrabold transition-all hover:translate-y-[-4px] shadow-2xl shadow-blue-600/30">
                    Book Trip
                  </Button>
                  <Button variant="outline" className="border-white/30 text-white bg-white/5 hover:bg-white/10 rounded-full px-10 py-8 text-lg font-extrabold backdrop-blur-md transition-all hover:translate-y-[-4px]">
                    Explore
                  </Button>
                </div>

                {/* Social Proof */}
                <div className="flex items-center gap-4 py-4 sm:py-0">
                  <div className="flex -space-x-4">
                    {[1, 2, 3, 4].map((i) => (
                      <img
                        key={i}
                        src={`https://i.pravatar.cc/150?u=traveler${i}`}
                        className="w-12 h-12 rounded-full border-2 border-blue-900 bg-blue-800 object-cover shadow-xl"
                        alt="User"
                      />
                    ))}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white font-bold text-lg leading-tight">2.5K+ Happy Customers</span>
                    <div className="flex items-center gap-2">
                      <div className="flex text-yellow-400">
                        {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={14} fill="currentColor" strokeWidth={0} />)}
                      </div>
                      <span className="text-white/60 text-xs font-semibold uppercase tracking-wider">Positive Reviews</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column - Images Layout */}
            <div className="relative h-[400px] lg:h-[600px] flex items-center justify-center lg:justify-end">
              <div className="relative w-full max-w-md lg:max-w-xl">
                {/* Left side image */}
                <motion.div
                  initial={{ opacity: 0, x: -100, rotate: -20, scale: 0.8 }}
                  animate={{ opacity: 1, x: -80, rotate: -12, scale: 0.9 }}
                  transition={{ delay: 0.6, duration: 1, type: "spring" }}
                  className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-[200px] aspect-[3/4] rounded-[2rem] overflow-hidden border-4 border-white/40 shadow-2xl"
                >
                  <img
                    src="https://images.unsplash.com/photo-1512100356956-c1226c9965a8?auto=format&fit=crop&q=80&w=800"
                    alt="Travel destination"
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Center Main Image */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4, duration: 0.8, type: "spring" }}
                  className="relative z-30 w-[280px] lg:w-[340px] aspect-[4/5] mx-auto rounded-[3rem] overflow-hidden border-[12px] border-white shadow-[0_40px_100px_-15px_rgba(0,0,0,0.7)] group"
                >
                  <img
                    src="https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&q=80&w=1200"
                    alt="Main Adventure"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <button className="absolute inset-0 m-auto w-20 h-20 bg-blue-600/90 backdrop-blur-md rounded-full flex items-center justify-center text-white shadow-2xl transform transition-all hover:scale-110 active:scale-95">
                    <Play fill="white" size={32} className="ml-1" />
                  </button>
                </motion.div>

                {/* Right side image */}
                <motion.div
                  initial={{ opacity: 0, x: 100, rotate: 20, scale: 0.8 }}
                  animate={{ opacity: 1, x: 80, rotate: 12, scale: 0.9 }}
                  transition={{ delay: 0.7, duration: 1, type: "spring" }}
                  className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-[200px] aspect-[3/4] rounded-[2rem] overflow-hidden border-4 border-white/40 shadow-2xl"
                >
                  <img
                    src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=800"
                    alt="Travel destination"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>
            </div>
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