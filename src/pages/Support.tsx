import { Footer } from "@/components/Footer";
import { Logo } from "@/components/Logo";
import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Mail, MessageCircle, Phone } from "lucide-react";

const Support = () => {
  const faqs = [
    {
      q: "Como faço uma reserva?",
      a: "Você pode reservar pelo WhatsApp (81) 98229-6400, pelo e-mail contato@viagensparadise.com.br ou pelo formulário da página de contato. Nossa equipe responde em até 24h.",
    },
    {
      q: "Quais formas de pagamento são aceitas?",
      a: "Aceitamos PIX, cartão de crédito (com opção de parcelamento), transferência bancária e boleto. As condições são informadas no momento da reserva.",
    },
    {
      q: "Posso parcelar minha viagem?",
      a: "Sim! Oferecemos opções de parcelamento no cartão de crédito e planos personalizados. Entre em contato para conhecer as condições atuais.",
    },
    {
      q: "E se eu precisar cancelar?",
      a: "As regras de cancelamento variam conforme o pacote e a antecedência. Consulte nossos Termos de Uso ou fale com nossa equipe para condições específicas do seu pacote.",
    },
    {
      q: "Preciso de seguro viagem?",
      a: "Para viagens internacionais é obrigatório. Para viagens nacionais é altamente recomendado. Podemos auxiliar na contratação do seguro mais adequado.",
    },
    {
      q: "Como funcionam as excursões em grupo?",
      a: "Trabalhamos com grupos guiados, com roteiros pré-definidos, hospedagem, transporte e acompanhamento de guia durante toda a viagem.",
    },
    {
      q: "Vocês emitem passagens aéreas separadas?",
      a: "Sim, emitimos passagens aéreas nacionais e internacionais, mesmo sem a contratação de pacote completo.",
    },
    {
      q: "Como recebo as informações da viagem?",
      a: "Após a confirmação da reserva, enviamos por e-mail e WhatsApp todos os vouchers, itinerário detalhado e orientações de embarque.",
    },
  ];

  return (
    <div className="min-h-screen bg-background font-sans">
      <SEO
        title="Central de Ajuda"
        description="Tire suas dúvidas e fale com a equipe da Paradise Turismo. Perguntas frequentes e canais de atendimento."
      />

      <nav className="bg-[#003366] px-8 lg:px-12 py-6">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between">
          <Logo />
          <Link to="/" className="text-white/80 hover:text-[#00C896] text-sm font-semibold uppercase tracking-wider">
            Início
          </Link>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-16 lg:py-24">
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-[#003366] mb-4">Como podemos ajudar?</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Encontre respostas rápidas ou fale diretamente com nossa equipe.
          </p>
        </div>

        {/* Canais de contato */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <a
            href="https://wa.me/5581982296400"
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 rounded-2xl border border-border bg-card hover:border-[#00C896] hover:shadow-lg transition-all text-center"
          >
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#00C896]/10 flex items-center justify-center group-hover:bg-[#00C896]/20 transition-colors">
              <MessageCircle className="text-[#00C896]" size={22} />
            </div>
            <h3 className="font-bold text-[#003366] mb-1">WhatsApp</h3>
            <p className="text-sm text-muted-foreground">(81) 98229-6400</p>
          </a>

          <a
            href="mailto:contato@viagensparadise.com.br"
            className="group p-6 rounded-2xl border border-border bg-card hover:border-[#00C896] hover:shadow-lg transition-all text-center"
          >
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#00C896]/10 flex items-center justify-center group-hover:bg-[#00C896]/20 transition-colors">
              <Mail className="text-[#00C896]" size={22} />
            </div>
            <h3 className="font-bold text-[#003366] mb-1">E-mail</h3>
            <p className="text-sm text-muted-foreground break-all">contato@viagensparadise.com.br</p>
          </a>

          <a
            href="tel:+5581982296400"
            className="group p-6 rounded-2xl border border-border bg-card hover:border-[#00C896] hover:shadow-lg transition-all text-center"
          >
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#00C896]/10 flex items-center justify-center group-hover:bg-[#00C896]/20 transition-colors">
              <Phone className="text-[#00C896]" size={22} />
            </div>
            <h3 className="font-bold text-[#003366] mb-1">Telefone</h3>
            <p className="text-sm text-muted-foreground">(81) 98229-6400</p>
          </a>
        </div>

        {/* FAQ */}
        <section>
          <h2 className="text-2xl lg:text-3xl font-bold text-[#003366] mb-8 text-center">Perguntas Frequentes</h2>
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border border-border rounded-xl px-5 bg-card"
              >
                <AccordionTrigger className="text-left font-semibold text-[#003366] hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-foreground/70 leading-relaxed">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>

        {/* CTA */}
        <div className="mt-16 p-8 lg:p-10 rounded-2xl bg-[#003366] text-white text-center">
          <h3 className="text-2xl font-bold mb-3">Não encontrou o que procurava?</h3>
          <p className="text-white/70 mb-6">Nossa equipe está pronta para ajudar você a planejar sua próxima viagem.</p>
          <Button
            onClick={() => window.open("https://wa.me/5581982296400?text=Olá!%20Preciso%20de%20ajuda.", "_blank")}
            className="bg-[#00C896] hover:bg-[#00b085] text-white px-8 py-6 rounded-lg font-bold"
          >
            Falar com a equipe
          </Button>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Support;
