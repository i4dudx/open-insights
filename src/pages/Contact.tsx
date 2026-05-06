import { useState } from "react";
import { Mail, Phone, MapPin, Send, MessageCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Footer } from "@/components/Footer";
import { Logo } from "@/components/Logo";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useToast } from "@/components/ui/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Mensagem enviada!",
      description: "Entraremos em contato o mais breve possível.",
    });
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar Simple */}
      <nav className="flex items-center justify-between px-8 lg:px-16 py-6 max-w-7xl mx-auto">
        <Logo />
        <div className="hidden lg:flex items-center gap-8">
          <Link to="/" className="text-gray-600 hover:text-primary font-medium transition-colors">Início</Link>
          <Link to="/about" className="text-gray-600 hover:text-primary font-medium transition-colors">Sobre</Link>
          <Link to="/roteiros" className="text-gray-600 hover:text-primary font-medium transition-colors">Calendário</Link>
          <Link to="/blog" className="text-gray-600 hover:text-primary font-medium transition-colors">Blog</Link>
        </div>
        <Button asChild className="rounded-full px-6">
          <a href="https://wa.me/5581982296400" target="_blank" rel="noopener noreferrer">WhatsApp</a>
        </Button>
      </nav>

      {/* Hero Section */}
      <section className="bg-primary py-20 lg:py-32 relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)`,
            backgroundSize: '30px 30px'
          }}
        />
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl lg:text-6xl font-serif font-bold text-white mb-6"
          >
            Fale Conosco
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/80 text-lg lg:text-xl max-w-2xl mx-auto font-light"
          >
            Estamos aqui para ajudar você a planejar sua próxima aventura. Tire suas dúvidas, envie sugestões ou peça um orçamento personalizado.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 lg:py-32 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Contact Info */}
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-serif font-bold text-gray-900 mb-8">Informações de Contato</h2>
              <p className="text-gray-600 leading-relaxed mb-10">
                Escolha o canal que preferir. Nossa equipe está pronta para atender você com toda atenção que sua viagem merece.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Telefone / WhatsApp</h4>
                  <p className="text-gray-600">81 982296400</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">E-mail</h4>
                  <p className="text-gray-600">contato@paradiseturismo.com.br</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Endereço</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Rua Professor Silvio Rabelo 1115 – Candeias<br />
                    Jaboatão dos Guararapes - PE
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Horário de Atendimento</h4>
                  <p className="text-gray-600">Segunda a Sexta: 09h às 18h<br />Sábado: 09h às 13h</p>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-[2rem] bg-paradise-orange/5 border border-paradise-orange/10 flex items-center gap-6">
              <div className="w-16 h-16 rounded-full bg-paradise-orange flex items-center justify-center text-white shrink-0">
                <MessageCircle size={32} />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-1">Atendimento Rápido</h4>
                <p className="text-gray-600 text-sm">Chame no WhatsApp para um retorno em minutos.</p>
                <a href="https://wa.me/5581982296400" target="_blank" rel="noopener noreferrer" className="text-paradise-orange font-bold text-sm hover:underline mt-2 inline-block">
                  Iniciar Conversa →
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-primary/5 border border-gray-100 p-10 lg:p-12">
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-8">Envie uma mensagem</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Nome Completo</label>
                  <Input 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Seu nome" 
                    className="rounded-xl border-gray-200 focus:border-primary py-6"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">E-mail</label>
                  <Input 
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="seu@email.com" 
                    className="rounded-xl border-gray-200 focus:border-primary py-6"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Assunto</label>
                <Input 
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  placeholder="Ex: Orçamento para Noronha" 
                  className="rounded-xl border-gray-200 focus:border-primary py-6"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-gray-700 ml-1">Mensagem</label>
                <Textarea 
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="Como podemos ajudar?" 
                  className="rounded-xl border-gray-200 focus:border-primary min-h-[160px] resize-none"
                />
              </div>
              <Button type="submit" className="w-full py-8 rounded-xl text-lg font-bold tracking-wide uppercase transition-all shadow-lg hover:shadow-primary/20">
                <Send size={18} className="mr-2" /> Enviar Mensagem
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-[400px] bg-gray-100 relative grayscale hover:grayscale-0 transition-all duration-700">
        <div className="absolute inset-0 flex items-center justify-center bg-gray-200">
          <div className="text-center">
            <MapPin size={48} className="text-primary mx-auto mb-4 opacity-30" />
            <p className="text-gray-400 font-medium tracking-widest uppercase text-xs">Jaboatão dos Guararapes - Pernambuco</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
