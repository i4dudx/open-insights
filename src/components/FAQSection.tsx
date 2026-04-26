import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X } from "lucide-react";
import { Button } from "./ui/button";

const faqData = [
  {
    question: "What is GaribaldHouse? What do you offer?",
    answer: "GaribaldHouse is a premium glamping destination that combines the luxury of a hotel with the beauty of nature. We offer high-end accommodations, breathtaking views, and personalized services to ensure an unforgettable stay."
  },
  {
    question: "What things will you need to take with you for vacation?",
    answer: "We recommend bringing comfortable clothing, sturdy walking shoes, personal toiletries, and your favorite camera. We provide linens, towels, and basic amenities, but feel free to bring any specific items that make you feel at home."
  },
  {
    question: "Are pets allowed at GaribaldHouse?",
    answer: "Yes, we are a pet-friendly glamping! We understand that pets are part of the family. We just ask that you inform us in advance so we can prepare for your furry friend's arrival."
  },
  {
    question: "Can I bring my own food and cook at GaribaldHouse?",
    answer: "Absolutely! Each unit comes with basic cooking facilities. However, we also offer a gourmet dining service if you'd prefer to let our chefs handle the meals while you relax."
  },
  {
    question: "What activities are available at the glamping?",
    answer: "There are plenty of activities to enjoy, including hiking trails, stargazing sessions, yoga classes, and guided nature tours. We also have communal areas for campfires and socializing."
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
              Questions you send us most frequently
            </h2>
          </div>
          <div className="flex flex-col items-center lg:items-end gap-6">
            <p className="text-gray-500 text-sm lg:text-base text-center lg:text-right max-w-xs lg:max-w-sm">
              Did not find an answer to your question? Leave a request and we will call you back within 5 minutes
            </p>
            <Button className="bg-[#00D1FF] hover:bg-[#00b8e6] text-white rounded-full px-8 py-6 text-sm font-bold tracking-wider uppercase transition-all hover:scale-105 active:scale-95 border-none">
              ASK YOUR QUESTION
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