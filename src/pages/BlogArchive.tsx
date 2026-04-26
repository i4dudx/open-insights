import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Calendar, User, ChevronRight, Globe2, Menu, X, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Footer } from "@/components/Footer";

const BLOG_POSTS = [
  {
    id: 1,
    title: "Explorando as Maravilhas Escondidas de Bali",
    excerpt: "Descubra templos secretos e praias intocadas nesta jornada pela ilha dos deuses...",
    author: "Alice Santos",
    date: "15 Mai, 2024",
    category: "Viagem",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Guia de Sobrevivência para Hiking nos Alpes",
    excerpt: "Tudo o que você precisa saber para sua primeira aventura nas montanhas europeias...",
    author: "Bruno Lima",
    date: "12 Mai, 2024",
    category: "Hiking",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "As Melhores Praias da Tailândia para 2024",
    excerpt: "Fuja do óbvio e conheça as ilhas menos exploradas do sudeste asiático...",
    author: "Carla Dias",
    date: "10 Mai, 2024",
    category: "Aventura",
    image: "https://images.unsplash.com/photo-1528181304800-2f140819ad9c?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "A Jornada Gastronômica pela Itália",
    excerpt: "Uma imersão nos sabores autênticos da Toscana e da Costa Amalfitana...",
    author: "Daniel Costa",
    date: "08 Mai, 2024",
    category: "Jornada",
    image: "https://images.unsplash.com/photo-1493306474905-b83896896263?q=80&w=1000&auto=format&fit=crop",
  },
];

const RECENT_POSTS = BLOG_POSTS.slice(0, 3);
const CATEGORIES = ["Viagem", "Jornada", "Hiking", "Aventura"];

const BlogArchive = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#020617] text-white font-sans">
      {/* Navbar - Reused from Index for consistency */}
      <nav className="relative z-50 flex items-center justify-between px-8 lg:px-12 py-6 max-w-[1600px] mx-auto w-full bg-transparent">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="bg-blue-600 p-2.5 rounded-xl transition-transform group-hover:scale-110 duration-300 shadow-lg shadow-blue-500/20">
            <Globe2 className="text-white w-7 h-7" />
          </div>
          <div className="flex flex-col -gap-1 text-left">
            <span className="text-2xl font-bold text-white tracking-tight leading-none font-serif">
              Paradise
            </span>
            <span className="text-[10px] font-bold text-blue-500 tracking-[0.2em] uppercase leading-none">
              Turismo
            </span>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-10 py-4">
          <Link to="/" className="text-white/90 hover:text-white text-sm font-semibold tracking-wider uppercase transition-colors">Início</Link>
          <Link to="/about" className="text-white/90 hover:text-white text-sm font-semibold tracking-wider uppercase transition-colors">Sobre Nós</Link>
          <Link to="/" className="text-white/90 hover:text-white text-sm font-semibold tracking-wider uppercase transition-colors">Destinos</Link>
          <Link to="/blog" className="text-blue-400 text-sm font-bold tracking-wider uppercase flex items-center gap-1">
            Blog <ChevronDown size={14} />
          </Link>
          <Link to="/" className="text-white/90 hover:text-white text-sm font-semibold tracking-wider uppercase transition-colors">Contato</Link>
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <Button className="bg-[#2563eb] hover:bg-blue-700 text-white rounded-md px-7 py-6 text-sm font-bold tracking-wider uppercase transition-all hover:scale-105">
            Reserve Agora
          </Button>
        </div>

        <button className="lg:hidden text-white p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=2070&auto=format&fit=crop" 
            alt="Aerial Island" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
        </div>
        <div className="relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl lg:text-7xl font-bold tracking-tight mb-4"
          >
            Arquivo de Blog
          </motion.h1>
          <div className="flex items-center justify-center gap-2 text-blue-400 font-medium">
            <Link to="/" className="hover:underline">Início</Link>
            <ChevronRight size={16} />
            <span className="text-white/80">Blog</span>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-[1400px] mx-auto px-6 py-20 lg:py-32">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Sidebar (Left) */}
          <aside className="w-full lg:w-1/3 space-y-12">
            {/* Search */}
            <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
              <h3 className="text-xl font-bold mb-6">Buscar no Blog</h3>
              <div className="relative">
                <Input 
                  placeholder="Pesquisar posts..." 
                  className="bg-white/5 border-white/10 rounded-full py-6 pl-6 pr-12 text-white placeholder:text-white/40 focus:ring-blue-500"
                />
                <button className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-400">
                  <Search size={20} />
                </button>
              </div>
            </div>

            {/* Categories */}
            <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
              <h3 className="text-xl font-bold mb-6">Categorias de Posts</h3>
              <ul className="space-y-4">
                {CATEGORIES.map((cat) => (
                  <li key={cat}>
                    <button className="flex items-center justify-between w-full text-white/70 hover:text-blue-400 transition-colors group">
                      <span className="font-medium">{cat}</span>
                      <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Recent Posts */}
            <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
              <h3 className="text-xl font-bold mb-6">Posts Recentes</h3>
              <div className="space-y-6">
                {RECENT_POSTS.map((post) => (
                  <Link key={post.id} to={`/blog/${post.id}`} className="flex gap-4 group">
                    <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm leading-tight group-hover:text-blue-400 transition-colors mb-1">
                        {post.title}
                      </h4>
                      <p className="text-white/50 text-xs flex items-center gap-1">
                        <Calendar size={12} /> {post.date}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>

          {/* Blog Grid (Right) */}
          <section className="w-full lg:w-2/3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {BLOG_POSTS.map((post) => (
                <motion.div 
                  key={post.id}
                  whileHover={{ y: -10 }}
                  className="group"
                >
                  <Link to={`/blog/${post.id}`}>
                    <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden mb-6">
                      <img 
                        src={post.image} 
                        alt={post.title} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute top-6 left-6">
                        <span className="bg-blue-600 text-white text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    <div className="space-y-3 px-2">
                      <div className="flex items-center gap-4 text-white/50 text-sm">
                        <span className="flex items-center gap-1.5 font-medium">
                          <User size={14} className="text-blue-400" /> {post.author}
                        </span>
                        <span className="w-1 h-1 rounded-full bg-white/20" />
                        <span className="flex items-center gap-1.5 font-medium">
                          <Calendar size={14} className="text-blue-400" /> {post.date}
                        </span>
                      </div>
                      <h2 className="text-2xl font-bold group-hover:text-blue-400 transition-colors leading-snug">
                        {post.title}
                      </h2>
                      <p className="text-white/60 line-clamp-2 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Pagination Placeholder */}
            <div className="mt-16 flex items-center justify-center gap-3">
              <Button variant="outline" className="w-12 h-12 rounded-full border-white/10 bg-white/5 hover:bg-blue-600 hover:border-blue-600 transition-all">1</Button>
              <Button variant="outline" className="w-12 h-12 rounded-full border-white/10 bg-white/5 hover:bg-blue-600 hover:border-blue-600 transition-all">2</Button>
              <Button variant="outline" className="w-12 h-12 rounded-full border-white/10 bg-white/5 hover:bg-blue-600 hover:border-blue-600 transition-all">
                <ChevronRight size={20} />
              </Button>
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BlogArchive;
