import { Facebook, Instagram, Mail, Phone, Send } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export const Footer = () => {
  const brandGreen = "#00C896";

  return (
    <footer className="relative bg-[#003366] text-white pt-12 pb-8 px-6 lg:pt-16 lg:pb-10">
      <div className="max-w-[1200px] mx-auto">
        
        {/* 1. Primeira linha - Reduzida */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 mb-12 border-b border-white/10 pb-12">
          {/* Coluna esquerda */}
          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold leading-tight">
              Transformando viagens em experiências inesquecíveis.
            </h2>
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              <div className="flex items-center gap-2 text-white/70 hover:text-[#00C896] transition-colors cursor-pointer group text-sm">
                <Mail size={16} />
                <span>contato@viagensparadise.com.br</span>
              </div>
              <div className="flex items-center gap-2 text-white/70 hover:text-[#00C896] transition-colors cursor-pointer group text-sm">
                <Phone size={16} />
                <span>(81) 98229-6400</span>
              </div>
            </div>
          </div>

          {/* Coluna direita - Newsletter mais compacta */}
          <div className="bg-white/5 p-6 rounded-2xl border border-white/10 self-center">
            <h3 className="text-base font-bold mb-4">Receba nossas novidades</h3>
            <div className="flex flex-col sm:flex-row gap-2">
              <Input 
                placeholder="Digite seu e-mail" 
                className="bg-white/10 border-white/10 text-white placeholder:text-white/40 h-11 rounded-lg focus:border-[#00C896] text-sm"
              />
              <Button className="bg-[#00C896] hover:bg-[#00b085] text-white h-11 px-6 rounded-lg font-bold text-sm">
                Inscrever-se
              </Button>
            </div>
          </div>
        </div>

        {/* 2. Segunda linha (4 colunas) - Espaçamento reduzido */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Empresa */}
          <div className="space-y-4">
            <h4 className="font-bold text-xs uppercase tracking-widest text-[#00C896]">Empresa</h4>
            <div className="flex flex-col space-y-2 text-sm text-white/60">
              <Link to="/about" className="hover:text-white transition-colors">Sobre Nós</Link>
              <Link to="/depoimentos" className="hover:text-white transition-colors">Depoimentos</Link>
              <Link to="/contato" className="hover:text-white transition-colors">Contato</Link>
            </div>
          </div>

          {/* Suporte */}
          <div className="space-y-4">
            <h4 className="font-bold text-xs uppercase tracking-widest text-[#00C896]">Suporte</h4>
            <div className="flex flex-col space-y-2 text-sm text-white/60">
              <Link to="/privacy" className="hover:text-white transition-colors">Privacidade</Link>
              <Link to="/terms" className="hover:text-white transition-colors">Termos</Link>
              <Link to="/support" className="hover:text-white transition-colors">Ajuda</Link>
            </div>
          </div>

          {/* Redes Sociais */}
          <div className="space-y-4">
            <h4 className="font-bold text-xs uppercase tracking-widest text-[#00C896]">Siga-nos</h4>
            <div className="flex gap-3">
              {[
                { Icon: Instagram, href: "https://www.instagram.com/paradiseturismoofc/" },
                { Icon: Facebook, href: "#" },
                { Icon: Mail, href: "mailto:contato@viagensparadise.com.br" }
              ].map(({ Icon, href }, i) => (
                <a 
                  key={i} 
                  href={href} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#00C896] hover:border-[#00C896] transition-all"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Copyright Mobile/Desktop */}
          <div className="col-span-2 md:col-span-1 space-y-4">
            <h4 className="font-bold text-xs uppercase tracking-widest text-[#00C896]">Legal</h4>
            <div className="text-[10px] text-white/40 leading-relaxed space-y-1">
              <p className="font-bold">LB DE GUSMÃO FILHO</p>
              <p>CNPJ: 34.166.438/0001-66</p>
              <p>Rua Prof. Sílvio Rabelo, 115, PE</p>
            </div>
          </div>
        </div>

        {/* Rodapé inferior - Bem compacto */}
        <div className="pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-[10px]">
            © 2026 Paradise Turismo. Todos os direitos reservados.
          </p>
          <div className="flex gap-6 text-[10px] text-white/30 uppercase tracking-tighter font-bold">
            <Link to="/privacy" className="hover:text-white">Privacidade</Link>
            <Link to="/terms" className="hover:text-white">Termos</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};