import { Button } from "@/components/ui/button";
import { Star, Menu, X, Search, User, ChevronDown, Plus, Play, History, Target, Users } from "lucide-react";
import { Logo } from "@/components/Logo";
import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { PopularPackages } from "@/components/PopularPackages";
import { ItineraryCalendar } from "@/components/ItineraryCalendar";
import { TravelHero } from "@/components/TravelHero";
import { TripSearch } from "@/components/TripSearch";

import { GalleryCollection } from "@/components/GalleryCollection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { Footer } from "@/components/Footer";
import { RecentBlogs } from "@/components/RecentBlogs";
import { FAQSection } from "@/components/FAQSection";
import { VirtualAssistant } from "@/components/VirtualAssistant";
import { SEO } from "@/components/SEO";
import { JsonLd } from "@/components/JsonLd";

const Index = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const travelAgencySchema = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "name": "Paradise Turismo",
    "image": "https://paradise-turismo.lovable.app/logo.png",
    "@id": "https://paradise-turismo.lovable.app",
    "url": "https://paradise-turismo.lovable.app",
    "telephone": "+5581982296400",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Rua Exemplo, 123",
      "addressLocality": "Recife",
      "addressRegion": "PE",
      "postalCode": "50000-000",
      "addressCountry": "BR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -8.047562,
      "longitude": -34.877002
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "09:00",
      "closes": "18:00"
    },
    "sameAs": [
      "https://www.instagram.com/paradise.turismo"
    ]
  };

  return (
    <div className="min-h-screen font-sans selection:bg-paradise-orange selection:text-white bg-background">
      <SEO 
        title="Início" 
        description="Agência de viagens com 33 anos de tradição. Roteiros exclusivos para Foz do Iguaçu, Maragogi, Serra da Capivara e mais. Viva experiências memoráveis."
      />
      <JsonLd data={travelAgencySchema} />
      {/* Navbar */}
      <nav className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-8 lg:px-12 py-6 max-w-[1600px] mx-auto w-full">
        {/* Logo */}
        <Logo />

        {/* Desktop Menu - Pill */}
        <div className="hidden lg:flex items-center gap-8 bg-black/40 backdrop-blur-xl shadow-sm border border-white/10 rounded-full px-10 py-4">
          <Link to="/" className="text-primary text-sm font-bold tracking-wider uppercase">Início</Link>
          <Link to="/about" className="text-white/80 hover:text-primary text-sm font-semibold tracking-wider uppercase transition-colors">Sobre Nós</Link>
          <Link to="/destinos" className="text-white/80 hover:text-primary text-sm font-semibold tracking-wider uppercase transition-colors">Destinos</Link>
          <a href="#calendar" className="text-white/80 hover:text-primary text-sm font-semibold tracking-wider uppercase transition-colors">Calendário</a>
          <Link to="/blog" className="text-white/80 hover:text-primary text-sm font-semibold tracking-wider uppercase transition-colors">Blog</Link>
          <Link to="/contato" className="text-white/80 hover:text-primary text-sm font-semibold tracking-wider uppercase transition-colors">Contato</Link>
        </div>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <button className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white bg-white/10 backdrop-blur-md hover:bg-white/20 transition-colors">
            <User size={18} />
          </button>
          <button className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white bg-white/10 backdrop-blur-md hover:bg-white/20 transition-colors">
            <Search size={18} />
          </button>
          <Button 
            onClick={() => window.open("https://wa.me/5581982296400?text=Olá!%20Gostaria%20de%20fazer%20uma%20reserva.", "_blank")}
            className="bg-secondary hover:bg-secondary/90 text-white rounded-md px-7 py-6 text-sm font-bold tracking-wider uppercase transition-all hover:scale-105 active:scale-95 border-none"
          >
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
            {["Início", "Sobre Nós", "Destinos", "Blog", "Contato"].map((item) => {
              const to = item === "Sobre Nós" ? "/about" : item === "Blog" ? "/blog" : item === "Contato" ? "/contato" : item === "Destinos" ? "/destinos" : "/";
              return <Link key={item} to={to} className="text-white text-lg font-semibold uppercase tracking-wider">{item}</Link>
            })}
            <Button 
              onClick={() => window.open("https://wa.me/5581982296400?text=Olá!%20Gostaria%20de%20fazer%20uma%20reserva.", "_blank")}
              className="bg-[#2563eb] hover:bg-blue-700 w-full rounded-md py-6 text-sm font-bold uppercase tracking-wider"
            >
              Reserve Agora
            </Button>
          </div>
        </motion.div>
      )}

      {/* Hero Section */}
      <TravelHero />

      {/* Popular Packages Section */}
      <PopularPackages />

      {/* Itinerary Calendar Section */}
      <ItineraryCalendar limit={3} />

      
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