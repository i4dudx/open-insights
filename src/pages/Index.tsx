import { Button } from "@/components/ui/button";
import { Star, Menu, X, Globe2, Search, User, ChevronDown, Plus, Play } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const Index = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen font-sans selection:bg-blue-500 selection:text-white bg-blue-950">
      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden flex flex-col">
        {/* Background Image & Overlay */}
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <img
            src="https://images.unsplash.com/photo-1506929113674-bf464010178c?auto=format&fit=crop&q=80&w=2400"
            alt="Tropical Island Aerial"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-blue-950/55" />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950/40 via-transparent to-blue-950/30" />
        </motion.div>

        {/* Navbar */}
        <nav className="relative z-50 flex items-center justify-between px-8 lg:px-12 py-6 max-w-[1600px] mx-auto w-full">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 text-white"
          >
            <div className="w-10 h-10 rounded-full bg-blue-500/80 flex items-center justify-center">
              <Globe2 size={22} className="text-white" strokeWidth={2.5} />
            </div>
            <span className="text-3xl font-bold tracking-tight">Travin</span>
          </motion.div>

          {/* Desktop Menu - Pill */}
          <div className="hidden lg:flex items-center gap-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-10 py-4">
            <a href="#home" className="text-blue-400 text-sm font-bold tracking-wider uppercase">Home</a>
            <a href="#about" className="text-white/90 hover:text-white text-sm font-semibold tracking-wider uppercase transition-colors">About Us</a>
            <a href="#destination" className="text-white/90 hover:text-white text-sm font-semibold tracking-wider uppercase transition-colors">Destination</a>
            <a href="#pages" className="text-white/90 hover:text-white text-sm font-semibold tracking-wider uppercase transition-colors flex items-center gap-1">
              Pages <ChevronDown size={14} />
            </a>
            <a href="#blog" className="text-white/90 hover:text-white text-sm font-semibold tracking-wider uppercase transition-colors">Blog</a>
            <a href="#contact" className="text-white/90 hover:text-white text-sm font-semibold tracking-wider uppercase transition-colors">Contact</a>
          </div>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors">
              <User size={18} />
            </button>
            <button className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors">
              <Search size={18} />
            </button>
            <Button className="bg-blue-500 hover:bg-blue-600 text-white rounded-md px-7 py-6 text-sm font-bold tracking-wider uppercase transition-all hover:scale-105 active:scale-95 border-none">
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
            className="lg:hidden absolute top-24 left-6 right-6 z-50 bg-blue-900/95 backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-2xl"
          >
            <div className="flex flex-col gap-6 text-center">
              {["Home", "About Us", "Destination", "Pages", "Blog", "Contact"].map((item) => (
                <a key={item} href="#" className="text-white text-lg font-semibold uppercase tracking-wider">{item}</a>
              ))}
              <Button className="bg-blue-500 hover:bg-blue-600 w-full rounded-md py-6 text-sm font-bold uppercase tracking-wider">Book Now</Button>
            </div>
          </motion.div>
        )}

        {/* Hero Content */}
        <div className="relative z-10 max-w-[1600px] mx-auto px-8 lg:px-12 pt-12 lg:pt-20 pb-16 flex-grow flex flex-col justify-center w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="max-w-5xl"
          >
            {/* Eyebrow */}
            <p className="text-white font-semibold tracking-[0.3em] text-sm mb-8 uppercase">
              Travel &amp; Tour Business
            </p>

            {/* Headline - Serif */}
            <h1 className="font-serif text-white text-6xl md:text-8xl lg:text-[9rem] leading-[1.05] mb-16 font-normal">
              Great Tour &amp; Journey<br />
              Begins With Us !!
            </h1>

            {/* Description + Social Proof Row */}
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
              <p className="text-white/80 text-base lg:text-lg leading-relaxed max-w-md">
                Commodo natoque nihil netus expedita odit unde erat cum fuga habitant culpa, eros, id ut corporis! Nostra taciti, dolorem urna, felis dapibus, delectus quasi, cubilia, risus dolorum faucibus excepturi.
              </p>

              {/* Social Proof */}
              <div className="flex items-center gap-5 lg:justify-end">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <img
                      key={i}
                      src={`https://i.pravatar.cc/150?u=traveler${i}`}
                      className="w-14 h-14 rounded-full border-[3px] border-white object-cover"
                      alt="Happy customer"
                    />
                  ))}
                  <div className="w-14 h-14 rounded-full border-[3px] border-white bg-blue-500 flex items-center justify-center text-white">
                    <Plus size={22} strokeWidth={2.5} />
                  </div>
                </div>
                <div className="flex flex-col">
                  <div className="flex items-baseline gap-2">
                    <span className="text-white font-bold text-3xl">25k+</span>
                    <span className="text-white font-semibold text-base">Happy Customers</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex text-yellow-400">
                      {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={16} fill="currentColor" strokeWidth={0} />)}
                    </div>
                    <span className="text-white/80 text-sm">(Positive Reviews)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button className="bg-blue-500 hover:bg-blue-600 text-white rounded-md px-10 py-7 text-sm font-bold tracking-wider uppercase transition-all hover:scale-105 active:scale-95 border-none">
                Learn More
              </Button>
              <Button
                variant="outline"
                className="border-2 border-white/40 text-white bg-transparent hover:bg-white/10 rounded-md px-10 py-7 text-sm font-bold tracking-wider uppercase transition-all"
              >
                Book Your Trip
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;
