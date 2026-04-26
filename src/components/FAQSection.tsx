import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X } from "lucide-react";
import { Button } from "./ui/button";

const faqData = [
  {
    question: "O que é a Travin? O que vocês oferecem?",
    answer: "A Travin é um destino de glamping premium que combina o luxo de um hotel com a beleza da natureza. Oferecemos acomodações de alto padrão, vistas deslumbrantes e serviços personalizados para garantir uma estadia inesquecível."
  },
  {
    question: "O que preciso levar para as férias?",
    answer: "Recomendamos trazer roupas confortáveis, calçados resistentes para caminhada, itens de higiene pessoal e sua câmera favorita. Fornecemos lençóis, toalhas e comodidades básicas, mas sinta-se à vontade para trazer qualquer item específico que o faça se sentir em casa."
  },
  {
    question: "Animais de estimação são permitidos na Travin?",
    answer: "Sim, somos um glamping amigo dos pets! Entendemos que os animais fazem parte da família. Pedimos apenas que nos informe com antecedência para que possamos nos preparar para a chegada do seu amigo peludo."
  },
  {
    question: "Posso levar minha própria comida e cozinhar na Travin?",
    answer: "Com certeza! Cada unidade vem com instalações básicas de cozinha. No entanto, também oferecemos um serviço de jantar gourmet se você preferir deixar nossos chefs cuidarem das refeições enquanto relaxa."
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
        <div className="flex-shrink-0 w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-[#00D1FF] flex items-center justify-center transition-transform duration-300">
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
            <Button className="bg-[#00D1FF] hover:bg-[#00b8e6] text-white rounded-full px-8 py-6 text-sm font-bold tracking-wider uppercase transition-all hover:scale-105 active:scale-95 border-none">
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