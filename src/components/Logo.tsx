import { Link } from "react-router-dom";

interface LogoProps {
  className?: string;
  imageClassName?: string;
}

export const Logo = ({ className = "flex items-center gap-3 group", imageClassName = "h-16 w-auto transition-transform group-hover:scale-105 duration-300 object-contain" }: LogoProps) => {
  return (
    <Link to="/" className={`${className} border border-red-500`}>
      <img 
        src="/logo.png" 
        alt="Paradise Turismo Logo" 
        className={`${imageClassName} min-w-[150px]`}
      />
    </Link>
  );
};
