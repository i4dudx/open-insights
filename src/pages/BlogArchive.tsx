import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, Calendar, User, ChevronRight, Menu, X, ChevronDown, Share2, Instagram, Facebook } from "lucide-react";
import { Logo } from "@/components/Logo";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Footer } from "@/components/Footer";
import blogSaoJoaoCover from "@/assets/blog-sao-joao-3.png";
import blogVelhoChicoCover from "@/assets/blog-velho-chico-1.png";
import gramadoCover from "@/assets/gramado-1.png";

const BLOG_POSTS = [
  {
    id: 1,
    title: "São João na Paraíba 2026 – Ano VIII: Uma Festa Junina Inesquecível!",
    excerpt: "Explore o roteiro completo de 05 dias por Ingá, Alagoa Grande, Areia, Bananeiras e o Parque do Povo.",
    author: "Paradise Turismo",
    date: "20 a 24.06.2026",
    category: "Evento",
    image: blogSaoJoaoCover,
  },
  {
    id: 2,
    title: "Excursão Aérea pela Europa: Uma Aventura Inesquecível!",
    excerpt: "Lisboa, Madri, Paris, Bruxelas e Amsterdam em um roteiro épico realizado em setembro de 2018.",
    author: "Paradise Turismo",
    date: "10 a 23.09.2018",
    category: "Internacional",
    image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Excursão Aérea a Lisboa e Norte de Portugal: Uma Aventura Inesquecível!",
    excerpt: "Uma jornada inesquecível pelas terras lusitanas, explorando o melhor de Lisboa e do Norte de Portugal.",
    author: "Paradise Turismo",
    date: "13 a 20.04.2019",
    category: "Internacional",
    image: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Excursão Rodoviária: Carnaval no Velho Chico",
    excerpt: "Viva a magia do Carnaval às margens do Rio São Francisco em uma excursão repleta de alegria.",
    author: "Paradise Turismo",
    date: "14 a 17.02.2026",
    category: "Nacional",
    image: blogVelhoChicoCover,
  },
  {
    id: 5,
    title: "Excursão Rodoviária ao Vale do Catimbau: Uma Aventura Inesquecível",
    excerpt: "Explore as formações rochosas e a beleza natural única do Vale do Catimbau com a Paradise Turismo.",
    author: "Paradise Turismo",
    date: "28 a 29.09.2024",
    category: "Aventura",
    image: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 6,
    title: "Excursão Aérea ao Chile: Uma Viagem que Encantou!",
    excerpt: "Relembre os momentos mágicos vividos em Santiago do Chile nesta excursão memorável de janeiro de 2017.",
    author: "Paradise Turismo",
    date: "Janeiro de 2017",
    category: "Internacional",
    image: "https://images.unsplash.com/photo-1512100356956-c12872638f59?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 7,
    title: "Excursão Rodoviária em Aracaju: Uma Aventura Inesquecível!",
    excerpt: "Uma experiência única na Semana Santa em Aracaju, desbravando as belezas de Sergipe.",
    author: "Paradise Turismo",
    date: "18 a 21.04.2025",
    category: "Nacional",
    image: "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 8,
    title: "Excursão Aérea da Paradise Turismo à Itália – De Milão a Roma",
    excerpt: "De Milão a Roma, uma imersão na cultura e história italiana em uma viagem inesquecível.",
    author: "Paradise Turismo",
    date: "12 a 21.04.2024",
    category: "Internacional",
    image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 9,
    title: "Excursão Aérea a Gramado: Um Natal Luz Mágico",
    excerpt: "Deixe-se encantar pelo Natal Luz de Gramado em uma excursão aérea mágica em novembro de 2025.",
    author: "Paradise Turismo",
    date: "11 a 15.11.2025",
    category: "Nacional",
    image: gramadoCover,
  },
];

const RECENT_POSTS = BLOG_POSTS.slice(0, 3);
const CATEGORIES = ["Viagem", "Jornada", "Hiking", "Aventura"];

const BlogArchive = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const query = searchParams.get("search");
    if (query) {
      setSearchTerm(query);
    }
  }, [searchParams]);

  const filteredPosts = BLOG_POSTS.filter(post => 
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.category.toLowerCase().includes(searchTerm.toLowerCase())
  );



  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      {/* Navbar - Reused from Index for consistency */}
      <nav className="relative z-50 flex items-center justify-between px-8 lg:px-12 py-6 max-w-[1600px] mx-auto w-full bg-transparent">
        <Logo />

        <div className="hidden lg:flex items-center gap-8 bg-white/95 backdrop-blur-md border border-border/50 shadow-sm rounded-full px-10 py-4">
          <Link to="/" className="text-foreground/80 hover:text-primary text-sm font-semibold tracking-wider uppercase transition-colors">Início</Link>
          <Link to="/about" className="text-foreground/80 hover:text-primary text-sm font-semibold tracking-wider uppercase transition-colors">Sobre Nós</Link>
          <Link to="/" className="text-foreground/80 hover:text-primary text-sm font-semibold tracking-wider uppercase transition-colors">Destinos</Link>
          <Link to="/blog" className="text-primary text-sm font-bold tracking-wider uppercase flex items-center gap-1">
            Blog <ChevronDown size={14} />
          </Link>
          <Link to="/" className="text-foreground/80 hover:text-primary text-sm font-semibold tracking-wider uppercase transition-colors">Contato</Link>
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <Button className="bg-secondary hover:bg-secondary/90 text-white rounded-md px-7 py-6 text-sm font-bold tracking-wider uppercase transition-all hover:scale-105">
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
          <div className="flex items-center justify-center gap-2 text-secondary font-medium">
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
            <div className="bg-slate-50 p-8 rounded-3xl border border-border shadow-sm">
              <h3 className="text-xl font-bold mb-6">Buscar no Blog</h3>
              <div className="relative">
                <Input 
                  placeholder="Pesquisar posts..." 
                  className="bg-muted border-border rounded-full py-6 pl-6 pr-12 text-foreground placeholder:text-muted-foreground focus:ring-primary"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button className="absolute right-4 top-1/2 -translate-y-1/2 text-primary">
                  <Search size={20} />
                </button>
              </div>
            </div>

            {/* Categories */}
            <div className="bg-slate-50 p-8 rounded-3xl border border-border shadow-sm">
              <h3 className="text-xl font-bold mb-6">Categorias de Posts</h3>
              <ul className="space-y-4">
                {CATEGORIES.map((cat) => (
                  <li key={cat}>
                    <button className="flex items-center justify-between w-full text-foreground/70 hover:text-primary transition-colors group">
                      <span className="font-medium">{cat}</span>
                      <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Recent Posts */}
            <div className="bg-slate-50 p-8 rounded-3xl border border-border shadow-sm">
              <h3 className="text-xl font-bold mb-6">Posts Recentes</h3>
              <div className="space-y-6">
                {RECENT_POSTS.map((post) => (
                  <Link key={post.id} to={`/blog/${post.id}`} className="flex gap-4 group">
                    <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm leading-tight group-hover:text-primary transition-colors mb-1">
                        {post.title}
                      </h4>
                      <p className="text-muted-foreground text-xs flex items-center gap-1">
                        <Calendar size={12} /> {post.date}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
            {/* Social Media Card */}
            <div className="bg-gradient-to-br from-primary to-primary-dark p-8 rounded-[2rem] text-center space-y-6 text-white">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                <Share2 className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold">Siga nossas Redes</h3>
              <p className="text-white/80 text-sm">Acompanhe nossos roteiros em tempo real e fique por dentro de todas as novidades.</p>
              <div className="flex justify-center gap-4">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors">
                  <Instagram size={24} />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors">
                  <Facebook size={24} />
                </a>
                <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors">
                  <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.89-.6-4.13-1.47-.13-.08-.23-.19-.35-.28l-.01 5.38c.01 1.61-.2 3.26-1.01 4.67-1.32 2.37-4.04 3.96-6.77 3.73-3.23-.1-6.1-2.61-6.65-5.8-.62-3.13 1.18-6.63 4.17-7.73.66-.27 1.37-.41 2.08-.43v4.16c-.53.11-1.05.29-1.51.6-.74.52-1.18 1.4-1.22 2.31-.05.9.3 1.84 1.02 2.4.67.55 1.54.76 2.38.63.85-.1 1.67-.62 2.11-1.38.38-.63.51-1.39.49-2.12l.02-12.83z"/></svg>
                </a>
              </div>
            </div>
          </aside>

          {/* Blog Grid (Right) */}
          <section className="w-full lg:w-2/3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredPosts.length > 0 ? (
                filteredPosts.map((post) => (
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
                          <span className="bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full">
                            {post.category}
                          </span>
                        </div>
                      </div>
                      <div className="space-y-3 px-2">
                        <div className="flex items-center gap-4 text-muted-foreground text-sm">
                          <span className="flex items-center gap-1.5 font-medium text-foreground">
                            <User size={14} className="text-primary" /> {post.author}
                          </span>
                          <span className="w-1 h-1 rounded-full bg-border" />
                          <span className="flex items-center gap-1.5 font-medium text-foreground">
                            <Calendar size={14} className="text-primary" /> {post.date}
                          </span>
                        </div>
                        <h2 className="text-2xl font-bold group-hover:text-primary transition-colors leading-snug">
                          {post.title}
                        </h2>
                        <p className="text-muted-foreground line-clamp-2 leading-relaxed">
                          {post.excerpt}
                        </p>
                      </div>
                    </Link>
                  </motion.div>
                ))
              ) : (
                <div className="col-span-full py-20 text-center">
                  <div className="bg-slate-50 rounded-3xl p-12 border border-dashed border-border">
                    <Search size={48} className="mx-auto text-muted-foreground mb-4 opacity-20" />
                    <h3 className="text-2xl font-bold text-foreground mb-2">Nenhum resultado encontrado</h3>
                    <p className="text-muted-foreground">
                      Não encontramos nada para "{searchTerm}". Tente pesquisar por outros termos como "Carnaval", "São João" ou "Europa".
                    </p>
                    <Button 
                      variant="link" 
                      className="mt-4 text-primary font-bold"
                      onClick={() => setSearchTerm("")}
                    >
                      Limpar pesquisa
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Pagination Placeholder */}
            <div className="mt-16 flex items-center justify-center gap-3">
              <Button variant="outline" className="w-12 h-12 rounded-full border-border bg-slate-50 text-foreground hover:bg-primary hover:text-white hover:border-primary transition-all">1</Button>
              <Button variant="outline" className="w-12 h-12 rounded-full border-border bg-slate-50 text-foreground hover:bg-primary hover:text-white hover:border-primary transition-all">2</Button>
              <Button variant="outline" className="w-12 h-12 rounded-full border-border bg-slate-50 text-foreground hover:bg-primary hover:text-white hover:border-primary transition-all">
                <ChevronRight size={20} />
              </Button>
            </div>
          </section>

        </div>

        <div className="mt-20 text-center pb-10">
          <Link to="/destinos">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-10 py-8 text-xl font-bold rounded-full shadow-xl hover:scale-105 transition-all w-full md:w-auto">
              Venha fazer parte da nossa história
            </Button>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BlogArchive;
