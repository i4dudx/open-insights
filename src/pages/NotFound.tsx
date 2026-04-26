import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Footer } from "@/components/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#020617]">
      <div className="flex-grow flex items-center justify-center">
        <div className="text-center">
          <h1 className="mb-4 text-4xl font-bold text-white">404</h1>
          <p className="mb-4 text-xl text-gray-400">Ops! Página não encontrada</p>
          <a href="/" className="text-[#2563eb] underline hover:text-blue-400">
            Voltar para o Início
          </a>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default NotFound;
