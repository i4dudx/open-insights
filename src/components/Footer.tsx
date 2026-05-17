import { Facebook, Instagram, Mail, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export const Footer = () => {
  const brandGreen = "#00C896";

  return (
    <footer className="relative bg-[#003366] text-white overflow-hidden border-t border-white/10">
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 py-16 lg:py-20">
        
        {/* 1. Topo do footer */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-12 pb-12 border-b border-white/10">
          
          {/* Coluna esquerda: Redes Sociais */}
          <div className="flex gap-4">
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
                className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center transition-all hover:bg-[#00C896] hover:border-[#00C896] hover:text-white hover:scale-110 active:scale-95 group"
              >
                <Icon size={20} className="transition-colors" />
              </a>
            ))}
          </div>

          {/* Coluna direita: Contatos */}
          <div className="flex flex-col sm:flex-row items-center gap-8 md:gap-12">
            <div 
              onClick={() => window.open("https://wa.me/5581982296400", "_blank")}
              className="flex items-center gap-4 group cursor-pointer"
            >
              <div className="w-11 h-11 rounded-full bg-white/5 flex items-center justify-center transition-all group-hover:bg-[#00C896]/20">
                <Phone size={18} className="text-white group-hover:text-[#00C896] transition-colors" />
              </div>
              <div className="text-center sm:text-left">
                <p className="text-white/50 text-[10px] uppercase tracking-widest font-bold mb-0.5">Telefone</p>
                <p className="text-base font-medium group-hover:text-[#00C896] transition-colors">(81) 98229-6400</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 group">
              <div className="w-11 h-11 rounded-full bg-white/5 flex items-center justify-center transition-all group-hover:bg-[#00C896]/20">
                <Mail size={18} className="text-white group-hover:text-[#00C896] transition-colors" />
              </div>
              <div className="text-center sm:text-left">
                <p className="text-white/50 text-[10px] uppercase tracking-widest font-bold mb-0.5">E-mail</p>
                <p className="text-base font-medium transition-colors group-hover:text-[#00C896]">paradiseturismo1@gmail.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Links rápidos */}
        <div className="py-12 flex flex-wrap justify-center gap-x-10 gap-y-6">
          {[
            { label: 'Sobre nós', path: '/about' },
            { label: 'Depoimentos', path: '/depoimentos' },
            { label: 'Política de Privacidade', path: '/privacy' },
            { label: 'Termos e Condições', path: '/terms' },
            { label: 'Suporte', path: '/support' },
            { label: 'Contato', path: '/contato' }
          ].map((link) => (
            <Link 
              key={link.label} 
              to={link.path} 
              className="text-white/90 text-sm font-semibold uppercase tracking-[0.15em] transition-all hover:text-[#00C896] relative group text-center"
            >
              {link.label}
              <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 bg-[#00C896] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* 3. Informações legais */}
        <div className="pt-12 border-t border-white/10 text-center space-y-6">
          <p className="text-white/60 text-sm tracking-wide">
            © 2026 <span className="font-bold text-white uppercase">Paradise Turismo</span>. Todos os direitos reservados.
          </p>
          <div className="text-white/40 text-[11px] leading-relaxed max-w-2xl mx-auto space-y-1">
            <p className="font-medium uppercase tracking-wider">LB DE GUSMÃO FILHO – AGÊNCIA DE VIAGENS | CNPJ: 34.166.438/0001-66</p>
            <p>Rua Professor Sílvio Rabelo, 115 – Candeias – Jaboatão dos Guararapes – PE</p>
            <p>Responsável: Luiz Buarque de Gusmão Filho</p>
          </div>
        </div>

      </div>
    </footer>
  );
};