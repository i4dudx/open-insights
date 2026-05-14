import { User, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const blogs = [
  {
    id: 1,
    title: "São João da Paradise Turismo: Uma Festa Junina Inesquecível!",
    date: "2026/2027",
    author: "Paradise Turismo",
    image: "https://images.unsplash.com/photo-1590480597474-9be467d93a0e?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Excursão Rodoviária: Carnaval no Velho Chico",
    date: "14 a 17.02.2026",
    author: "Paradise Turismo",
    image: "https://images.unsplash.com/photo-1506477331477-33d6d8b3dc85?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 9,
    title: "Excursão Aérea a Gramado: Um Natal Luz Mágico",
    date: "11 a 15 de novembro de 2025",
    author: "Paradise Turismo",
    image: "https://images.unsplash.com/photo-1517400508447-f8dd518b86db?q=80&w=800&auto=format&fit=crop",
  },
];

export const RecentBlogs = () => {
  return (
    <section className="bg-background py-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-paradise-green text-sm font-bold tracking-[0.2em] uppercase mb-4 block"
          >
            BLOGS RECENTES
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-foreground text-4xl lg:text-5xl font-bold font-serif mb-6"
          >
            De Nossos Diários
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground max-w-2xl mx-auto"
          >
            Mantenha-se atualizado com nossas histórias de viagens, dicas e inspiração para suas próximas férias dos sonhos.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {blogs.map((blog, index) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <Link to={`/blog/${blog.id}`}>
                <div className="overflow-hidden rounded-2xl mb-6">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-110 group-hover:brightness-110"
                  />
                </div>
                
                <div className="flex items-center gap-4 text-sm text-paradise-green/80 mb-4">
                  <div className="flex items-center gap-1.5">
                    <User size={14} />
                    <span>por {blog.author}</span>
                  </div>
                  <div className="w-[1px] h-3 bg-gray-700" />
                  <div className="flex items-center gap-1.5">
                    <Clock size={14} />
                    <span>{blog.date}</span>
                  </div>
                </div>

                <h3 className="text-foreground text-xl lg:text-2xl font-semibold font-serif leading-tight group-hover:text-primary transition-colors cursor-pointer">
                  {blog.title}
                </h3>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};