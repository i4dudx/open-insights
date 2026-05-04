import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Camera, Info, ArrowRight, ArrowLeft, Send, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const destinations = [
  {
    slug: "fernando-de-noronha",
    title: "Descubra Fernando de Noronha",
    heroImage: "https://images.unsplash.com/photo-1516306580123-e6e52b1b7b5d?auto=format&fit=crop&q=80&w=2000",
    content: "Fernando de Noronha é um arquipélago brasileiro no Oceano Atlântico, considerado um dos destinos mais deslumbrantes do planeta. Com praias de areia branca, águas cristalinas em tons de azul e verde, e uma fauna marinha exuberante, o arquipélago oferece uma experiência única de ecoturismo e preservação ambiental.",
    sections: [
      {
        subtitle: "Natureza Preservada",
        text: "O Parque Nacional Marinho abriga tartarugas marinhas, golfinhos-rotadores e uma impressionante variedade de peixes e corais. O controle de visitantes garante a preservação desse patrimônio natural da humanidade."
      },
      {
        subtitle: "Praias Inesquecíveis",
        text: "Da icônica Baía do Sancho, eleita várias vezes como a praia mais bonita do mundo, até a Praia do Leão e a Baía dos Porcos, cada canto de Noronha oferece paisagens de tirar o fôlego."
      }
    ],
    highlights: [
      { label: "Melhor época para visitar", value: "Agosto a Fevereiro (temporada de golfinhos)" },
      { label: "Principais praias", value: "Baía do Sancho, Praia do Leão, Cacimba do Padre" },
      { label: "Atividades", value: "Mergulho, snorkeling, trilhas, observação de golfinhos" },
      { label: "Taxa de preservação", value: "Obrigatória — limita número de visitantes" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1516306580123-e6e52b1b7b5d?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1537802908590-1f8f2a3c8d5a?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1516912481808-3406841bd33c?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&q=80&w=800"
    ]
  }
];

const otherDestinations = [
  { title: "Lençóis Maranhenses", image: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?auto=format&fit=crop&q=80&w=300", slug: "lencois" },
  { title: "Rio de Janeiro", image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&q=80&w=300", slug: "rio" },
  { title: "Jericoacoara", image: "https://images.unsplash.com/photo-1537802908590-1f8f2a3c8d5a?auto=format&fit=crop&q=80&w=300", slug: "jeri" }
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
              <h3 className="text-xl font-serif border-b border-border pb-4">Outros Destinos Populares</h3>
              <div className="space-y-4">
                {otherDestinations.map((dest, idx) => (
                  <Link key={idx} to={`/destinos/${dest.slug}`} className="group flex items-center gap-4">
                    <div className="h-20 w-20 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={dest.image} alt={dest.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div>
                      <h4 className="font-bold group-hover:text-primary transition-colors">{dest.title}</h4>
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
        <footer className="mt-24 pt-12 border-t border-border flex flex-col md:flex-row justify-between items-center gap-8">
          <Link to="/blog">
            <Button variant="outline" className="border-border text-foreground hover:bg-muted gap-2 px-8 py-6">
              <ArrowLeft size={18} />
              VOLTAR AO ARQUIVO DO BLOG
            </Button>
          </Link>
          <Button className="bg-primary hover:bg-primary/90 text-white gap-2 px-8 py-6">
            PRÓXIMO DESTINO
            <ArrowRight size={18} />
          </Button>
        </footer>
      </main>
    </div>
  );
};

export default DestinationDetail;
