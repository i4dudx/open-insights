import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import About from "./pages/About.tsx";
import BlogArchive from "./pages/BlogArchive.tsx";
import BlogPost from "./pages/BlogPost.tsx";
import NotFound from "./pages/NotFound.tsx";
import DestinationDetail from "./pages/DestinationDetail.tsx";
import DestinationsLandingPage from "./pages/DestinationsLandingPage.tsx";
import Itineraries from "./pages/Itineraries.tsx";
import Testimonials from "./pages/Testimonials.tsx";
import Contact from "./pages/Contact.tsx";
import Privacy from "./pages/Privacy.tsx";
import Terms from "./pages/Terms.tsx";
import Support from "./pages/Support.tsx";
import ScrollToTop from "./components/ScrollToTop.tsx";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp.tsx";
import { useSmoothScroll } from "./hooks/useSmoothScroll";

const queryClient = new QueryClient();

const App = () => {
  useSmoothScroll();
  return (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<BlogArchive />} />
          <Route path="/blog/:id" element={<BlogPost />} />
          <Route path="/destinos/:slug" element={<DestinationDetail />} />
          <Route path="/expedicao/:slug" element={<DestinationDetail />} />
          <Route path="/destinos" element={<DestinationsLandingPage />} />
          <Route path="/roteiros" element={<Itineraries />} />
          <Route path="/depoimentos" element={<Testimonials />} />
          <Route path="/contato" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/support" element={<Support />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <FloatingWhatsApp />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
  );
};

export default App;
