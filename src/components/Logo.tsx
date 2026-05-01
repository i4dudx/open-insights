import { Link } from "react-router-dom";
import { Globe2 } from "lucide-react";

interface LogoProps {
  className?: string;
}

export const Logo = ({ className = "flex items-center gap-3 group" }: LogoProps) => {
  return (
    <Link to="/" className={className}>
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
  );
};
