import { Facebook, Instagram, Mail, Phone, Send } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export const Footer = () => {
  const brandGreen = "#00C896";

  return (
    <footer className="relative bg-[#003366] text-white pt-16 pb-8 px-6 lg:pt-24 lg:pb-12">
      <div className="max-w-[1200px] mx-auto">
        
        {/* 1. Primeira linha (duas colunas) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 mb-16 lg:mb-24">
          {/* Coluna esquerda */}
          <div className="space-y-8">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              Transformando viagens em experiências inesquecíveis.
            </h2>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-white/80 hover:text-[#00C896] transition-colors cursor-pointer group">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#00C896]/20 transition-all">
                  <Mail size={18} />
                </div>
                <span className="text-lg">paradiseturismo1@gmail.com</span>
              </div>
              <div className="flex items-center gap-3 text-white/80 hover:text-[#00C896] transition-colors cursor-pointer group">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#00C896]/20 transition-all">
                  <Phone size={18} />
                </div>
                <span className="text-lg">(81) 98229-6400</span>
              </div>
            </div>
          </div>

          {/* Coluna direita */}
          <div className="bg-white/5 p-8 md:p-10 rounded-[24px] border border-white/10 self-start">
            <h3 className="text-xl font-bold mb-6">Receba nossas novidades</h3>
            <div className="flex flex-col sm:flex-row gap-3">
              <Input 
                placeholder="Digite seu e-mail" 
                className="bg-white/10 border-white/10 text-white placeholder:text-white/40 h-14 rounded-xl focus:border-[#00C896] transition-all"
              />
              <Button className="bg-[#00C896] hover:bg-[#00b085] text-white h-14 px-8 rounded-xl font-bold transition-all shadow-lg shadow-[#00C896]/20">
                Inscrever-se
              </Button>
            </div>
          </div>
        </div>

        {/* 2. Segunda linha (4 colunas) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 mb-16 border-b border-white/10 pb-16">
          {/* Contato */}
          <div className="space-y-6">
            <h4 className="font-bold text-lg uppercase tracking-wider text-[#00C896]">Contato</h4>
            <div className="space-y-4 text-white/70">
              <p className="hover:text-white transition-colors cursor-pointer">paradiseturismo1@gmail.com</p>
              <p className="hover:text-white transition-colors cursor-pointer">(81) 98229-6400</p>
            </div>
          </div>

          {/* Empresa */}
          <div className="space-y-6">
            <h4 className="font-bold text-lg uppercase tracking-wider text-[#00C896]">Empresa</h4>
            <div className="flex flex-col space-y-4 text-white/70">
              <Link to="/about" className="hover:text-white transition-colors">Sobre Nós</Link>
              <Link to="/depoimentos" className="hover:text-white transition-colors">Depoimentos</Link>
              <Link to="/contato" className="hover:text-white transition-colors">Contato</Link>
            </div>
          </div>

          {/* Suporte */}
          <div className="space-y-6">
            <h4 className="font-bold text-lg uppercase tracking-wider text-[#00C896]">Suporte</h4>
            <div className="flex flex-col space-y-4 text-white/70">
              <Link to="/privacy" className="hover:text-white transition-colors">Política de Privacidade</Link>
              <Link to="/terms" className="hover:text-white transition-colors">Termos e Condições</Link>
              <Link to="/support" className="hover:text-white transition-colors">Suporte</Link>
            </div>
          </div>

          {/* Redes Sociais */}
          <div className="space-y-6 text-center sm:text-left">
            <h4 className="font-bold text-lg uppercase tracking-wider text-[#00C896]">Redes Sociais</h4>
            <div className="flex justify-center sm:justify-start gap-4">
              {[
                { Icon: Instagram, label: "Instagram", href: "https://www.instagram.com/paradise_turismo/" },
                { Icon: Facebook, label: "Facebook", href: "#" },
                { Icon: Mail, label: "Email", href: "mailto:paradiseturismo1@gmail.com" }
              ].map(({ Icon, label, href }, i) => (
                <a 
                  key={i} 
                  href={href} 
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center transition-all hover:bg-[#00C896] hover:border-[#00C896] hover:text-white hover:scale-110"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* 4. Rodapé inferior */}
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-white/60 text-sm">
              © 2026 Paradise Turismo. Todos os direitos reservados.
            </p>
            <div className="flex gap-8 text-white/50 text-sm uppercase tracking-widest font-bold">
              <Link to="/privacy" className="hover:text-[#00C896] transition-colors">Política de Privacidade</Link>
              <Link to="/terms" className="hover:text-[#00C896] transition-colors">Termos e Condições</Link>
            </div>
          </div>

          {/* Informações legais */}
          <div className="text-white/30 text-[11px] leading-relaxed border-t border-white/5 pt-8">
            <p className="font-bold uppercase mb-1">LB DE GUSMÃO FILHO – AGÊNCIA DE VIAGENS</p>
            <p>CNPJ: 34.166.438/0001-66 | Rua Professor Sílvio Rabelo, 115 – Candeias – Jaboatão dos Guararapes – PE</p>
            <p>Responsável: Luiz Buarque de Gusmão Filho</p>
          </div>
        </div>

      </div>
    </footer>
  );
};