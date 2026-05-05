import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X } from "lucide-react";
import { Button } from "./ui/button";

const faqData = [
  {
    question: "O que é a Paradise Turismo? O que vocês oferecem?",
    answer: "A Paradise Turismo é uma agência de viagens premium dedicada a criar jornadas inesquecíveis e experiências personalizadas. Oferecemos destinos exclusivos, suporte completo e serviços de alto padrão para garantir sua viagem dos sonhos."
  },
  {
    question: "O que preciso levar para as férias?",
    answer: "Recomendamos trazer roupas confortáveis, calçados adequados para suas atividades, itens de higiene pessoal e seus documentos de viagem. Para destinos específicos, forneceremos um guia detalhado do que levar."
  },
  {
    question: "Animais de estimação são permitidos nas viagens?",
    answer: "Depende do destino escolhido! Muitos de nossos parceiros são pet-friendly. Pedimos que nos informe seu interesse para que possamos selecionar as melhores opções para você e seu amigo peludo."
  },
  {
    question: "Posso personalizar meu próprio roteiro?",
    answer: "Com certeza! Somos especialistas em viagens personalizadas. Nossa equipe trabalhará com você para criar um roteiro que atenda a todos os seus desejos e necessidades específicos."
  },
  {
    question: "Quais atividades estão disponíveis no glamping?",
    answer: "Há muitas atividades para aproveitar, incluindo trilhas, sessões de observação de estrelas, aulas de ioga e passeios guiados pela natureza. Também temos áreas comuns para fogueiras e socialização."
  }
];

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className="bg-gray-50 border border-gray-100 rounded-[2rem] p-6 lg:p-8 cursor-pointer shadow-sm transition-all duration-300 hover:shadow-md"
      onClick={() => setIsOpen(!isOpen)}
    >
      <div className="flex items-center gap-4 lg:gap-6">
        <div className="flex-shrink-0 w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-paradise-green flex items-center justify-center transition-transform duration-300">
          {isOpen ? (
            <Plus className="text-white w-4 h-4 lg:w-5 lg:h-5" />
          ) : (
            <X className="text-white w-4 h-4 lg:w-5 lg:h-5" />
          )}
        </div>
        <h3 className="text-[#020617] font-bold text-base lg:text-lg leading-tight">
          {question}
        </h3>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0, marginTop: 0 }}
            animate={{ height: "auto", opacity: 1, marginTop: 16 }}
            exit={{ height: 0, opacity: 0, marginTop: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="text-gray-500 text-sm lg:text-base leading-relaxed pl-12 lg:pl-16">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const FAQSection = () => {
  return (
    <section className="bg-white py-20 px-6 lg:py-32">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 lg:mb-20">
          <div className="max-w-2xl text-center lg:text-left">
            <h2 className="text-[#020617] text-4xl lg:text-6xl font-serif leading-tight">
              Perguntas que você nos envia com mais frequência
            </h2>
          </div>
          <div className="flex flex-col items-center lg:items-end gap-6">
            <p className="text-gray-500 text-sm lg:text-base text-center lg:text-right max-w-xs lg:max-w-sm">
              Não encontrou uma resposta para sua pergunta? Deixe uma solicitação e ligaremos de volta em 5 minutos
            </p>
            <Button 
              onClick={() => window.open("https://wa.me/5581982296400?text=Olá!%20Gostaria%20de%20fazer%20uma%20pergunta.", "_blank")}
              className="bg-secondary hover:bg-secondary/90 text-white rounded-full px-8 py-6 text-sm font-bold tracking-wider uppercase transition-all hover:scale-105 active:scale-95 border-none"
            >
              FAÇA SUA PERGUNTA
            </Button>
          </div>
        </div>

        {/* FAQ Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
          {faqData.map((item, index) => (
            <FAQItem key={index} question={item.question} answer={item.answer} />
          ))}
        </div>
      </div>
    </section>
  );
};