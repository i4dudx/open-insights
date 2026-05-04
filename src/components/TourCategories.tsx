import { motion } from "framer-motion";
import { Mountain, Waves, Ship, Bike, Tent } from "lucide-react";
import { Button } from "./ui/button";

const categories = [
  {
    name: "Trilhas",
    destinations: "10 Destinos",
    price: "$450",
    icon: <Mountain className="text-paradise-green w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=2070&auto=format&fit=crop"
  },
  {
    name: "Praias",
    destinations: "10 Destinos",
    price: "$450",
    icon: <Waves className="text-paradise-green w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop"
  },
  {
    name: "Cruzeiros",
    destinations: "10 Destinos",
    price: "$450",
    icon: <Ship className="text-paradise-green w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1548574505-5e239809ee19?q=80&w=2032&auto=format&fit=crop"
  },
  {
    name: "Ciclismo",
    destinations: "10 Destinos",
    price: "$450",
    icon: <Bike className="text-paradise-green w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=2070&auto=format&fit=crop"
  },
  {
    name: "Acampamento",
    destinations: "10 Destinos",
    price: "$450",
    icon: <Tent className="text-paradise-green w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=2070&auto=format&fit=crop"
  }
];

export const TourCategories = () => {
  return (
    <section className="bg-background py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="text-left">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-paradise-green text-xs font-bold tracking-[0.4em] uppercase block mb-4"
            >
              CATEGORIAS DE TURISMO
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-foreground text-4xl md:text-5xl lg:text-6xl font-serif leading-tight"
            >
              Planeje Suas Férias <br className="hidden md:block" /> Perfeitas Conosco
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Button className="bg-secondary hover:bg-secondary/90 text-white font-bold text-xs tracking-[0.2em] px-10 py-7 rounded-none transition-all uppercase h-auto">
              MAIS CATEGORIAS
            </Button>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-16">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col items-center group"
            >
              {/* Vertical Pill Image */}
              <div className="relative w-full aspect-[2/3.5] rounded-full overflow-visible mb-12 border-[6px] border-primary/5 group-hover:border-primary/30 transition-all duration-500">
                <div className="w-full h-full rounded-full overflow-hidden">
                  <img 
                    src={cat.image} 
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                {/* Floating Icon */}
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl z-20 border-4 border-background group-hover:scale-110 transition-transform duration-300">
                  {cat.icon}
                </div>
              </div>
              
              {/* Category Info */}
              <div className="text-center">
                <h3 className="text-foreground font-bold text-2xl mb-2">{cat.name}</h3>
                <div className="space-y-1">
                  <p className="text-muted-foreground text-sm font-medium">{cat.destinations}</p>
                  <p className="text-muted-foreground/60 text-sm">(A partir de {cat.price})</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};