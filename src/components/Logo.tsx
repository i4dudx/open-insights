import { Link } from "react-router-dom";
import logoParadise from "@/assets/logo-paradise.png";

interface LogoProps {
  className?: string;
  imageClassName?: string;
}

export const Logo = ({ 
  className = "flex items-center group",
  imageClassName = "h-16 lg:h-20 w-auto transition-transform group-hover:scale-105 duration-300 object-contain rounded-full shadow-xl border-2 border-white/20"
}: LogoProps) => {
  return (
    <Link to="/" className={className}>
      <img 
        src={logoParadise} 
        alt="Paradise Turismo e Eventos - Desde 1993" 
        className={imageClassName}
      />
    </Link>
  );
};
