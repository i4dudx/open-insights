import { Link } from "react-router-dom";

interface LogoProps {
  className?: string;
  imageClassName?: string;
}

export const Logo = ({ className = "flex items-center gap-3 group", imageClassName = "h-12 w-auto transition-transform group-hover:scale-105 duration-300" }: LogoProps) => {
  return (
    <Link to="/" className={className}>
      <img 
        src="/logo.png" 
        alt="Paradise Turismo Logo" 
        className={imageClassName}
      />
    </Link>
  );
};
