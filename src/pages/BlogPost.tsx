import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Search, Calendar, User, ChevronRight, Globe2, Menu, X, ChevronDown, Share2, Facebook, Twitter, Instagram, MessageSquare, Quote } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Footer } from "@/components/Footer";

const POST_DATA = {
  id: 1,
  title: "Explorando as Maravilhas de Bali",
  category: "Viagem",
  date: "15 de Maio de 2024",
  author: "Alice Santos",
  featuredImage: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=2000&auto=format&fit=crop",
  gallery: [
    "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1559628233-eb1b1a45564b?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1558005530-d7c496598c41?q=80&w=1000&auto=format&fit=crop"
  ],
  content: [
    {
      type: "h2",
      text: "O Coração Cultural da Indonésia"
    },
    {
      type: "p",
      text: "Bali não é apenas um destino; é um estado de espírito, uma aspiração, um estado tropical de espírito. A rica cultura da ilha se manifesta em todos os níveis da vida, desde as oferendas de pétalas de flores encontradas em todos os lugares, até as procissões de moradores alegres em trajes tradicionais que fecham as estradas principais para cerimônias de templos."
    },
    {
      type: "quote",
      text: "Viajar para Bali é descobrir que o paraíso existe e está mais perto do que imaginamos. Cada templo conta uma história de séculos de devoção."
    },
    {
      type: "h3",
      text: "O que fazer em Ubud"
    },
    {
      type: "p",
      text: "Ubud é o centro cultural de Bali. Aqui você encontrará campos de arroz em tons de verde que desafiam a imaginação e templos antigos que parecem saídos de um filme de aventura."
    },
    {
      type: "list",
      title: "Dicas de Viagem:",
      items: [
        "Visite o Santuário da Floresta dos Macacos Sagrados logo cedo.",
        "Explore os terraços de arroz de Tegalalang ao amanhecer.",
        "Participe de uma aula de culinária local em uma vila tradicional.",
        "Reserve um tempo para uma massagem balinesa autêntica."
      ]
    }
  ]
};

const RECENT_POSTS = [
  { id: 1, title: "Explorando as Maravilhas de Bali", date: "15 Mai, 2024", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=200&auto=format&fit=crop" },
  { id: 2, title: "Hiking nos Alpes Franceses", date: "12 Mai, 2024", image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=200&auto=format&fit=crop" },
  { id: 3, title: "As Melhores Praias de 2024", date: "10 Mai, 2024", image: "https://images.unsplash.com/photo-1528181304800-2f140819ad9c?q=80&w=200&auto=format&fit=crop" },
];

const BlogPost = () => {
  const { id } = useParams();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#020617] text-white font-sans selection:bg-blue-600">
      {/* Navbar - Reused */}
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
          <Button className="bg-[#2563eb] hover:bg-blue-700 text-white rounded-md px-7 py-6 text-sm font-bold tracking-wider uppercase transition-all">
            Reserve Agora
          </Button>
        </div>

        <button className="lg:hidden text-white p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Header Section */}
      <header className="max-w-[1200px] mx-auto px-6 pt-20 pb-12 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <span className="bg-blue-600/20 text-blue-400 text-xs font-bold uppercase tracking-[0.2em] px-5 py-2.5 rounded-full border border-blue-600/30">
            {POST_DATA.category}
          </span>
          <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight leading-tight max-w-4xl mx-auto">
            {POST_DATA.title}
          </h1>
          <div className="flex items-center justify-center gap-6 text-white/60 font-medium">
            <span className="flex items-center gap-2">
              <User size={18} className="text-blue-500" /> {POST_DATA.author}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
            <span className="flex items-center gap-2">
              <Calendar size={18} className="text-blue-500" /> {POST_DATA.date}
            </span>
          </div>
        </motion.div>
      </header>

      {/* Featured Image */}
      <section className="max-w-[1400px] mx-auto px-6 mb-20">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="aspect-[21/9] rounded-[3rem] overflow-hidden shadow-2xl border border-white/5"
        >
          <img src={POST_DATA.featuredImage} alt={POST_DATA.title} className="w-full h-full object-cover" />
        </motion.div>
      </section>

      {/* Main Content & Sidebar */}
      <main className="max-w-[1400px] mx-auto px-6 pb-32">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Article Body (Left) */}
          <article className="w-full lg:w-2/3 space-y-10">
            {POST_DATA.content.map((block, idx) => {
              if (block.type === "h2") return <h2 key={idx} className="text-3xl font-bold mt-12 mb-6">{block.text}</h2>;
              if (block.type === "h3") return <h3 key={idx} className="text-2xl font-bold mt-8 mb-4">{block.text}</h3>;
              if (block.type === "p") return <p key={idx} className="text-lg text-white/70 leading-relaxed mb-6">{block.text}</p>;
              if (block.type === "quote") return (
                <div key={idx} className="relative my-12 p-10 bg-blue-600/10 border-l-4 border-blue-500 rounded-2xl">
                  <Quote size={40} className="text-blue-500/30 absolute top-4 right-6" />
                  <p className="text-xl italic font-medium text-blue-100 relative z-10">
                    "{block.text}"
                  </p>
                </div>
              );
              if (block.type === "list") return (
                <div key={idx} className="bg-white/5 p-8 rounded-3xl border border-white/10 space-y-4">
                  <h4 className="text-xl font-bold text-blue-400">{block.title}</h4>
                  <ul className="space-y-4">
                    {block.items?.map((item, i) => (
                      <li key={i} className="flex items-start gap-3 text-white/80">
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
              return null;
            })}

            {/* CTA to Destination Page */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-400 p-10 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8 my-12 shadow-2xl shadow-blue-600/20">
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-bold text-white mb-2">Inspirado por Bali?</h3>
                <p className="text-white/80">Confira nosso guia completo de destino e planeje sua viagem.</p>
              </div>
              <Link to="/destinos/bali">
                <Button className="bg-white text-blue-600 hover:bg-slate-100 font-bold px-8 py-6 rounded-xl flex items-center gap-2">
                  VER DETALHES DO DESTINO
                  <ChevronRight size={18} />
                </Button>
              </Link>
            </div>

            {/* Gallery */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-12">
              {POST_DATA.gallery.map((img, i) => (
                <div key={i} className={`overflow-hidden rounded-3xl border border-white/10 ${i === 0 ? 'md:col-span-2' : ''}`}>
                  <img src={img} alt="Gallery item" className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              ))}
            </div>

            {/* Article Footer / Share */}
            <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-4">
                <span className="text-sm font-bold uppercase tracking-widest text-white/40">Compartilhar:</span>
                <div className="flex gap-2">
                  <button className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-600 transition-colors">
                    <Facebook size={18} />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-400 transition-colors">
                    <Twitter size={18} />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-pink-600 transition-colors">
                    <Instagram size={18} />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-blue-500 transition-colors">
                    <Share2 size={18} />
                  </button>
                </div>
              </div>
              <div className="flex gap-4">
                <Button variant="outline" className="rounded-full border-white/10 bg-white/5 hover:bg-white/10 px-8">
                  Post Anterior
                </Button>
                <Button variant="outline" className="rounded-full border-white/10 bg-white/5 hover:bg-white/10 px-8">
                  Próximo Post
                </Button>
              </div>
            </div>
          </article>

          {/* Sidebar (Right) */}
          <aside className="w-full lg:w-1/3 space-y-12">
            {/* Search */}
            <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
              <h3 className="text-xl font-bold mb-6">Buscar no Blog</h3>
              <div className="relative">
                <Input placeholder="Pesquisar..." className="bg-white/5 border-white/10 rounded-full py-6 pl-6 pr-12 text-white" />
                <button className="absolute right-4 top-1/2 -translate-y-1/2 text-blue-400">
                  <Search size={20} />
                </button>
              </div>
            </div>

            {/* Recent Posts */}
            <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
              <h3 className="text-xl font-bold mb-6">Posts Populares</h3>
              <div className="space-y-6">
                {RECENT_POSTS.map((post) => (
                  <Link key={post.id} to={`/blog/${post.id}`} className="flex gap-4 group">
                    <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 border border-white/10">
                      <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm leading-tight group-hover:text-blue-400 transition-colors mb-2">
                        {post.title}
                      </h4>
                      <p className="text-white/50 text-xs flex items-center gap-1.5">
                        <Calendar size={12} className="text-blue-500" /> {post.date}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Related Topics / Newsletter */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-[2rem] text-center space-y-6">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                <MessageSquare className="text-white" />
              </div>
              <h3 className="text-2xl font-bold">Assine nossa Newsletter</h3>
              <p className="text-white/80 text-sm">Receba dicas exclusivas de viagem e promoções imperdíveis.</p>
              <div className="space-y-3">
                <Input placeholder="Seu e-mail" className="bg-white/20 border-white/10 placeholder:text-white/60 text-white rounded-xl" />
                <Button className="w-full bg-white text-blue-600 hover:bg-white/90 font-bold py-6 rounded-xl">
                  Inscrever-se
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Related Posts Section */}
      <section className="bg-white/5 py-24 border-y border-white/10">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-blue-400 font-bold uppercase tracking-widest text-xs">Explore mais</span>
              <h2 className="text-4xl font-bold mt-2">Posts Relacionados</h2>
            </div>
            <Link to="/blog" className="text-blue-400 font-bold hover:underline flex items-center gap-2">
              Ver tudo <ChevronRight size={18} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {RECENT_POSTS.map((post) => (
              <div key={post.id} className="group cursor-pointer">
                <div className="aspect-video rounded-3xl overflow-hidden mb-6 border border-white/5">
                  <img src={post.image.replace('200', '1000')} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <h3 className="text-xl font-bold group-hover:text-blue-400 transition-colors">{post.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPost;
