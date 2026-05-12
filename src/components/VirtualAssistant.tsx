import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User, Palmtree } from "lucide-react";
import { Button } from "./ui/button";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  id: string;
  text: string;
  sender: "bot" | "user";
  timestamp: Date;
}

export const VirtualAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Olá! Sou o assistente da Paradise Turismo. Como posso ajudar com sua viagem hoje?",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!message.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: message,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setMessage("");

    // Simulate bot response
    setTimeout(() => {
      const botResponseText = getBotResponse(message);
      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponseText,
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMsg]);

      // If response mentions WhatsApp, offer a redirect after a short delay
      if (botResponseText.includes("WhatsApp")) {
        setTimeout(() => {
          window.open("https://wa.me/5581982296400?text=Olá!%20Vim%20pelo%20chat%20do%20site.", "_blank");
        }, 1500);
      }
    }, 1000);
  };

  const getBotResponse = (input: string) => {
    const lowerInput = input.toLowerCase();
    if (lowerInput.includes("roteiro") || lowerInput.includes("itinerário")) {
      return "Temos roteiros incríveis para diversos destinos! Qual região você tem interesse em explorar?";
    }
    if (lowerInput.includes("preço") || lowerInput.includes("valor") || lowerInput.includes("quanto")) {
      return "Os valores variam de acordo com o destino e duração. Você pode conferir nossos destinos populares na página inicial ou me dizer um destino específico!";
    }
    if (lowerInput.includes("ajuda") || lowerInput.includes("contato")) {
      return "Você pode entrar em contato conosco pelo WhatsApp: 81 98229-6400. Deseja ser redirecionado para lá agora?";
    }
    return "Entendi! Para que eu possa te ajudar melhor com os roteiros, poderia me dar mais detalhes sobre o que você procura?";
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="bg-[#0f172a] border border-white/10 rounded-2xl shadow-2xl w-[350px] sm:w-[400px] h-[500px] flex flex-col mb-4 overflow-hidden backdrop-blur-xl"
          >
            {/* Header */}
            <div className="bg-primary p-4 flex items-center justify-between text-white">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <Palmtree size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-sm">Suporte 24h</h3>
                  <p className="text-[10px] text-white/80">Online agora</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="hover:bg-white/10 p-1 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-black/20">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                      msg.sender === "user"
                        ? "bg-primary text-white rounded-tr-none"
                        : "bg-white/10 text-white rounded-tl-none"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/10 bg-black/40">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Digite sua dúvida sobre roteiros..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-white focus:outline-none focus:border-secondary"
                />
                <Button
                  onClick={handleSend}
                  size="icon"
                  className="rounded-full bg-primary hover:bg-primary/90 h-9 w-9 shrink-0"
                >
                  <Send size={16} />
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!isOpen && showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="absolute right-20 bottom-2 bg-white text-gray-800 px-4 py-2 rounded-xl shadow-lg border border-gray-100 whitespace-nowrap hidden sm:block"
          >
            <div className="text-sm font-medium">Como posso ajudar você?</div>
            <div className="absolute right-[-6px] top-1/2 -translate-y-1/2 w-3 h-3 bg-white rotate-45 border-r border-t border-gray-100" />
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setShowTooltip(false);
              }}
              className="absolute -top-2 -left-2 bg-gray-200 text-gray-500 rounded-full p-0.5 hover:bg-gray-300 transition-colors"
            >
              <X size={10} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          setIsOpen(!isOpen);
          setShowTooltip(false);
        }}
        className="w-14 h-14 rounded-full bg-paradise-green text-white shadow-lg flex items-center justify-center hover:bg-paradise-green/90 transition-colors"
      >
        {isOpen ? <X size={28} /> : <Palmtree size={28} />}
      </motion.button>
    </div>
  );
};
