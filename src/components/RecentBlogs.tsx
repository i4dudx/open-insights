import { User, Clock } from "lucide-react";
import { motion } from "framer-motion";

const blogs = [
  {
    id: 1,
    title: "Island Hopping And Weather Tips For Tour",
    date: "August 27, 2024",
    author: "XPERTEAM",
    image: "https://images.unsplash.com/photo-1506929113614-bb48858a2040?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "The Ultimate Guide to Tropical Paradise",
    date: "August 28, 2024",
    author: "XPERTEAM",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Exploring Hidden Gems in Remote Islands",
    date: "August 29, 2024",
    author: "XPERTEAM",
    image: "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=800&auto=format&fit=crop",
  },
];

export const RecentBlogs = () => {
  return (
    <section className="bg-[#020617] py-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-blue-400 text-sm font-bold tracking-[0.2em] uppercase mb-4 block"
          >
            RECENT BLOGS
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white text-4xl lg:text-5xl font-bold font-serif mb-6"
          >
            From Our Journals
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            Stay updated with our latest travel stories, tips, and inspiration for your next dream vacation.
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
              <div className="overflow-hidden rounded-2xl mb-6">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-110 group-hover:brightness-110"
                />
              </div>
              
              <div className="flex items-center gap-4 text-sm text-blue-400/80 mb-4">
                <div className="flex items-center gap-1.5">
                  <User size={14} />
                  <span>by {blog.author}</span>
                </div>
                <div className="w-[1px] h-3 bg-gray-700" />
                <div className="flex items-center gap-1.5">
                  <Clock size={14} />
                  <span>{blog.date}</span>
                </div>
              </div>

              <h3 className="text-white text-xl lg:text-2xl font-semibold font-serif leading-tight group-hover:text-blue-400 transition-colors cursor-pointer">
                {blog.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
