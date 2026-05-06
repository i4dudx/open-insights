import { Facebook, Twitter, Instagram, Phone, Mail, Globe, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="relative bg-primary text-white overflow-hidden">
      {/* World Map Dots Pattern overlay - Using a repeating radial gradient to simulate dots */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />
      
      {/* Optional: Add a very faint SVG world map if available, but dots are cleaner for watermark */}
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 lg:py-28">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 lg:gap-24">
          {/* Column 1: About Company */}
          <div className="space-y-8">
            <h3 className="text-3xl font-serif font-bold tracking-tight text-white">Sobre a Empresa</h3>
            <p className="text-white/70 leading-relaxed font-light text-lg">
              A Paradise Turismo é sua companheira de viagem definitiva, dedicada a criar jornadas inesquecíveis e experiências perfeitas. Acreditamos que cada viagem é uma história esperando para ser contada.
            </p>
            <div className="flex gap-4">
              {[
                { Icon: Facebook, label: "Facebook" },
                { Icon: Twitter, label: "Twitter" },
                { Icon: Instagram, label: "Instagram" },
                { Icon: MessageCircle, label: "WhatsApp" },
                { Icon: Globe, label: "Behance" }
              ].map(({ Icon, label }, i) => (
                <a 
                  key={i} 
                  href={label === "WhatsApp" ? "https://wa.me/5581982296400" : "#"} 
                  target={label === "WhatsApp" ? "_blank" : undefined}
                  rel={label === "WhatsApp" ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="w-11 h-11 rounded-full border border-white/30 flex items-center justify-center transition-all hover:bg-white hover:text-primary hover:scale-110 active:scale-95 bg-transparent"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Customer Support */}
          <div className="space-y-8">
            <h3 className="text-3xl font-serif font-bold tracking-tight text-white">Suporte ao Cliente</h3>
            <p className="text-white/70 leading-relaxed font-light text-lg">
              Nossa dedicada equipe de suporte está disponível 24 horas por dia para garantir que suas viagens sejam tranquilas e sem preocupações.
            </p>
            <div className="space-y-6">
              <div 
                onClick={() => window.open("https://wa.me/5581982296400", "_blank")}
                className="flex items-center gap-5 group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center transition-all group-hover:bg-white/20 group-hover:scale-105">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-white/60 text-xs uppercase tracking-widest font-bold mb-0.5">Número de Telefone</p>
                  <p className="text-xl font-medium">81- 982296400</p>
                </div>
              </div>
              <div className="flex items-center gap-5 group cursor-pointer">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center transition-all group-hover:bg-white/20 group-hover:scale-105">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-white/60 text-xs uppercase tracking-widest font-bold mb-0.5">Endereço de E-mail</p>
                  <p className="text-xl font-medium">CONTATO@PARADISETURISMO.COM.BR</p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 3: Get Updates & More */}
          <div className="space-y-8">
            <h3 className="text-3xl font-serif font-bold tracking-tight text-white">Receba Atualizações</h3>
            <p className="text-white/70 leading-relaxed font-light text-lg">
              Junte-se à nossa comunidade e ganhe <span className="text-white font-bold underline decoration-white/30 underline-offset-4">15% de desconto</span> em sua próxima aventura ao se inscrever hoje.
            </p>
            <div className="space-y-4">
              <input 
                type="email" 
                placeholder="Seu endereço de e-mail.." 
                className="w-full px-7 py-5 rounded-full bg-white text-gray-900 focus:outline-none focus:ring-4 focus:ring-white/20 placeholder:text-gray-400 transition-all text-lg"
              />
              <Button className="w-full bg-transparent border border-white/60 hover:bg-white hover:text-primary rounded-full py-8 text-base font-black tracking-widest transition-all uppercase shadow-lg hover:shadow-white/10">
                INSCREVA-SE AGORA
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-primary-dark relative z-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col lg:flex-row justify-between items-center gap-8 text-center lg:text-left">
          <div className="flex flex-col gap-2">
            <p className="text-white/60 text-base tracking-wide">
              Copyright © 2024 <span className="font-bold text-white uppercase tracking-tighter">Paradise Turismo</span>. Todos os direitos reservados.
            </p>
            <div className="text-white/50 text-xs space-y-1">
              <p>LB DE GUSMAO FILHO – AGENCIA DE VIAGENS | CNPJ: 34.166.438/0001-66</p>
              <p>RUA PROFESSOR SILVIO RABELO 1115 – CANDEIAS – JABOATÃO DOS GUARARAPES-PE</p>
              <p>Responsável: LUIZ BUARQUE DE GUSMÃO FILHO</p>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-4 text-white/60 text-sm font-semibold uppercase tracking-widest">
            {[
              { label: 'Política de Privacidade', key: 'Privacy Policy' },
              { label: 'Sobre nós', key: 'About us' },
              { label: 'Suporte', key: 'Support' },
              { label: 'Depoimentos', key: 'Testimonials' },
              { label: 'Contato', key: 'Contact' },
              { label: 'Termos e Condições', key: 'Terms & Conditions' }
            ].map((link) => (
              <Link key={link.key} to={link.key === 'About us' ? '/about' : link.key === 'Testimonials' ? '/depoimentos' : link.key === 'Contact' ? '/contato' : '#'} className="hover:text-white transition-colors relative group">
                {link.label}
                <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};