import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Camera, Info, ArrowRight, ArrowLeft, Send, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const destinations = [
  {
    slug: "bali",
    title: "Descubra a Magia de Bali",
    heroImage: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=2000",
    content: "Bali é muito mais do que apenas um destino de férias; é um estado de espírito, uma aspiração, um estado tropical de espírito. A ilha dos Deuses oferece uma mistura inigualável de praias de areia branca, ondas de surfe de classe mundial, florestas tropicais exuberantes e uma cultura espiritual profunda.",
    sections: [
      {
        subtitle: "Cultura e Tradição",
        text: "Das danças tradicionais em Ubud aos templos sagrados como o Uluwatu, a cultura balinesa é onipresente e fascinante. Os festivais coloridos e a hospitalidade calorosa dos locais tornam cada visita única."
      },
      {
        subtitle: "Natureza Exuberante",
        text: "Explore os terraços de arroz de Tegalalang ou mergulhe nas águas cristalinas de Nusa Penida. Bali é um santuário para os amantes da natureza e aventureiros."
      }
    ],
    highlights: [
      { label: "Melhor época para visitar", value: "Abril a Outubro (estação seca)" },
      { label: "Principais pontos turísticos", value: "Ubud, Uluwatu, Tanah Lot, Seminyak" },
      { label: "Cultura local", value: "Hinduísmo balinês, Dança Kecak, Artesanato" },
      { label: "Moeda", value: "Rupia Indonésia (IDR)" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1537944434965-cf4679d1a598?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&q=80&w=800"
    ]
  }
];

const otherDestinations = [
  { title: "Alpes Suíços", image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&q=80&w=300", slug: "suica" },
  { title: "Baía de Ha Long", image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=300", slug: "vietna" },
  { title: "Tóquio Moderno", image: "https://images.unsplash.com/photo-1540959733332-e94e270b2d42?auto=format&fit=crop&q=80&w=300", slug: "japao" }
];

const DestinationDetail = () => {
  const { slug } = useParams();
  const destination = destinations.find(d => d.slug === slug) || destinations[0];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Banner */}
      <section className="relative h-[70vh] w-full overflow-hidden">
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          src={destination.heroImage} 
          alt={destination.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-16">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="flex items-center gap-2 mb-4 text-primary font-semibold uppercase tracking-widest text-sm">
                <MapPin size={16} />
                Destinos Populares
              </div>
              <h1 className="text-5xl md:text-7xl font-serif mb-6">{destination.title}</h1>
            </motion.div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <section className="prose prose-invert max-w-none">
              <p className="text-xl text-foreground/80 leading-relaxed font-light">
                {destination.content}
              </p>
              
              {destination.sections.map((section, idx) => (
                <div key={idx} className="mt-12">
                  <h2 className="text-3xl font-serif text-foreground mb-4">{section.subtitle}</h2>
                  <p className="text-foreground/70 leading-relaxed">{section.text}</p>
                </div>
              ))}
            </section>

            {/* Highlights List */}
            <section className="bg-white border border-border rounded-3xl p-8 md:p-12 shadow-sm">
              <h3 className="text-2xl font-serif mb-8 flex items-center gap-3">
                <Info className="text-primary" />
                Destaques do Destino
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {destination.highlights.map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <span className="text-muted-foreground text-sm font-bold uppercase tracking-wider">{item.label}</span>
                    <p className="text-foreground text-lg">{item.value}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Image Gallery Mosaic */}
            <section className="space-y-8">
              <h3 className="text-3xl font-serif flex items-center gap-3">
                <Camera className="text-primary" />
                Galeria de Inspiração
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {destination.gallery.map((img, idx) => (
                  <motion.div 
                    key={idx}
                    whileHover={{ scale: 1.02 }}
                    className={`rounded-2xl overflow-hidden cursor-pointer h-64 ${idx === 0 ? 'md:col-span-2 md:h-[500px]' : ''}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover hover:opacity-80 transition-opacity" />
                  </motion.div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-12">
            {/* Inquiry Form */}
            <div className="bg-primary rounded-3xl p-8 shadow-2xl">
              <h3 className="text-2xl font-serif mb-2 text-white">Consulta sobre este Destino</h3>
              <p className="text-white/80 text-sm mb-6">Fale com um especialista para planejar sua viagem.</p>
              <form className="space-y-4">
                <Input placeholder="Seu Nome" className="bg-white/10 border-white/20 text-white placeholder:text-white/70 focus:bg-white/20" />
                <Input placeholder="Seu Email" type="email" className="bg-white/10 border-white/20 text-white placeholder:text-white/70 focus:bg-white/20" />
                <Textarea placeholder="Sua Mensagem" className="bg-white/10 border-white/20 text-white placeholder:text-white/70 focus:bg-white/20 min-h-[120px]" />
                <Button className="w-full bg-secondary text-white hover:bg-secondary/90 font-bold py-6 gap-2 border-none">
                  <Send size={18} />
                  ENVIAR CONSULTA
                </Button>
              </form>
            </div>

            {/* Other Destinations */}
            <div className="space-y-6">
              <h3 className="text-xl font-serif border-b border-white/10 pb-4">Outros Destinos Populares</h3>
              <div className="space-y-4">
                {otherDestinations.map((dest, idx) => (
                  <Link key={idx} to={`/destinos/${dest.slug}`} className="group flex items-center gap-4">
                    <div className="h-20 w-20 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={dest.image} alt={dest.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div>
                      <h4 className="font-bold group-hover:text-blue-400 transition-colors">{dest.title}</h4>
                      <div className="flex items-center gap-1 text-yellow-400 mt-1">
                        <Star size={12} fill="currentColor" />
                        <Star size={12} fill="currentColor" />
                        <Star size={12} fill="currentColor" />
                        <Star size={12} fill="currentColor" />
                        <Star size={12} fill="currentColor" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Navigation Footer */}
        <footer className="mt-24 pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <Link to="/blog">
            <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 gap-2 px-8 py-6">
              <ArrowLeft size={18} />
              VOLTAR AO ARQUIVO DO BLOG
            </Button>
          </Link>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white gap-2 px-8 py-6">
            PRÓXIMO DESTINO
            <ArrowRight size={18} />
          </Button>
        </footer>
      </main>
    </div>
  );
};

export default DestinationDetail;
