import { Button } from "@/components/ui/button";
import { Star, Menu, X, Globe2, Search, User, ChevronDown, Plus, Play } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { PopularPackages } from "@/components/PopularPackages";
import { TravelHero } from "@/components/TravelHero";
import { TripSearch } from "@/components/TripSearch";
import { TourCategories } from "@/components/TourCategories";
import { GalleryCollection } from "@/components/GalleryCollection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { Footer } from "@/components/Footer";
import { RecentBlogs } from "@/components/RecentBlogs";
import { FAQSection } from "@/components/FAQSection";
import { VirtualAssistant } from "@/components/VirtualAssistant";

const Index = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen font-sans selection:bg-blue-500 selection:text-white bg-[#020617]">
      {/* Navbar */}
      <nav className="relative z-50 flex items-center justify-between px-8 lg:px-12 py-6 max-w-[1600px] mx-auto w-full">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="bg-blue-600 p-2.5 rounded-xl transition-transform group-hover:scale-110 duration-300 shadow-lg shadow-blue-500/20">
            <Globe2 className="text-white w-7 h-7" />
          </div>
          <div className="flex flex-col -gap-1">
            <span className="text-2xl font-bold text-white tracking-tight leading-none font-serif">
              Paradise
            </span>
            <span className="text-[10px] font-bold text-blue-500 tracking-[0.2em] uppercase leading-none">
              Turismo
            </span>
          </div>
        </Link>

        {/* Desktop Menu - Pill */}
        <div className="hidden lg:flex items-center gap-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-10 py-4">
          <a href="#home" className="text-blue-400 text-sm font-bold tracking-wider uppercase">Início</a>
          <Link to="/about" className="text-white/90 hover:text-white text-sm font-semibold tracking-wider uppercase transition-colors">Sobre Nós</Link>
          <a href="#destination" className="text-white/90 hover:text-white text-sm font-semibold tracking-wider uppercase transition-colors">Destinos</a>
          <a href="#pages" className="text-white/90 hover:text-white text-sm font-semibold tracking-wider uppercase transition-colors flex items-center gap-1">
            Páginas <ChevronDown size={14} />
          </a>
          <Link to="/blog" className="text-white/90 hover:text-white text-sm font-semibold tracking-wider uppercase transition-colors">Blog</Link>
          <a href="#contact" className="text-white/90 hover:text-white text-sm font-semibold tracking-wider uppercase transition-colors">Contato</a>
        </div>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <button className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors">
            <User size={18} />
          </button>
          <button className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors">
            <Search size={18} />
          </button>
          <Button className="bg-[#2563eb] hover:bg-blue-700 text-white rounded-md px-7 py-6 text-sm font-bold tracking-wider uppercase transition-all hover:scale-105 active:scale-95 border-none">
            Reserve Agora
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
          className="lg:hidden absolute top-24 left-6 right-6 z-50 bg-[#020617]/95 backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-2xl"
        >
          <div className="flex flex-col gap-6 text-center">
            {["Início", "Sobre Nós", "Destinos", "Páginas", "Blog", "Contato"].map((item) => {
              const to = item === "Sobre Nós" ? "/about" : item === "Blog" ? "/blog" : "/";
              return <Link key={item} to={to} className="text-white text-lg font-semibold uppercase tracking-wider">{item}</Link>
            })}
            <Button className="bg-[#2563eb] hover:bg-blue-700 w-full rounded-md py-6 text-sm font-bold uppercase tracking-wider">Reserve Agora</Button>
          </div>
        </motion.div>
      )}

      {/* Hero Section */}
      <TravelHero />

      {/* Spacer for the overlapping images */}
      <div className="h-40 lg:h-64" />

      {/* Popular Packages Section */}
      <PopularPackages />

      {/* Choose Your Trip Section */}
      <TripSearch />
      <TourCategories />
      <GalleryCollection />
      <TestimonialsSection />
      <RecentBlogs />
      <FAQSection />
      <Footer />
      <VirtualAssistant />
    </div>
  );
};

export default Index;