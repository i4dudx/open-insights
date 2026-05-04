import React from "react";
import { ItineraryCalendar } from "@/components/ItineraryCalendar";
import { Footer } from "@/components/Footer";
import { Logo } from "@/components/Logo";
import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const Itineraries = () => {
  return (
    <div className="min-h-screen bg-background pt-24">
      {/* Simple Nav for this page */}
      <nav className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-8 lg:px-12 py-6 max-w-[1600px] mx-auto w-full bg-white/80 backdrop-blur-md border-b">
        <Logo />
        <Button asChild variant="ghost" className="gap-2">
          <Link to="/">
            <ChevronLeft size={18} />
            Voltar ao Início
          </Link>
        </Button>
      </nav>

      <main>
        {/* We pass a prop to show all if we want, but currently ItineraryCalendar shows all filtered. 
            The user wants the Index page to show only 3, so we'll need to update ItineraryCalendar to accept a limit prop.
        */}
        <ItineraryCalendar showAllByDefault={true} />
      </main>

      <Footer />
    </div>
  );
};

export default Itineraries;
