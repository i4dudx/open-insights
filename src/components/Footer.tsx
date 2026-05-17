import { Facebook, Instagram, Mail, Phone } from "lucide-react";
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
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 lg:py-16">
        <div className="flex flex-col items-center justify-center space-y-8">
          <div className="flex gap-6">
            {[
              { Icon: Instagram, label: "Instagram", href: "https://www.instagram.com/paradise_turismo/" },
              { Icon: Facebook, label: "Facebook", href: "#" },
              { Icon: Mail, label: "Gmail", href: "mailto:paradiseturismo1@gmail.com" }
            ].map(({ Icon, label, href }, i) => (
              <a 
                key={i} 
                href={href} 
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-14 h-14 rounded-full border border-white/30 flex items-center justify-center transition-all hover:bg-white hover:text-primary hover:scale-110 active:scale-95 bg-transparent"
              >
                <Icon size={24} />
              </a>
            ))}
          </div>
          
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
            <div 
              onClick={() => window.open("https://wa.me/5581982296400", "_blank")}
              className="flex items-center gap-4 group cursor-pointer"
            >
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center transition-all group-hover:bg-white/20">
                <Phone size={18} />
              </div>
              <div>
                <p className="text-white/60 text-[10px] uppercase tracking-widest font-bold mb-0.5">Telefone</p>
                <p className="text-lg font-medium">81- 982296400</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 group">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center transition-all group-hover:bg-white/20">
                <Mail size={18} />
              </div>
              <div>
                <p className="text-white/60 text-[10px] uppercase tracking-widest font-bold mb-0.5">E-mail</p>
                <p className="text-lg font-medium">PARADISETURISMO1@GMAIL.COM</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-primary-dark relative z-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col lg:flex-row justify-between items-center gap-8 text-center lg:text-left">
          <div className="flex flex-col gap-2">
            <p className="text-white/60 text-base tracking-wide">
              Copyright © 2026 <span className="font-bold text-white uppercase tracking-tighter">Paradise Turismo</span>. Todos os direitos reservados.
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