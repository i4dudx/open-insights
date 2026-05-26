import { Footer } from "@/components/Footer";
import { Logo } from "@/components/Logo";
import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";

const Terms = () => {
  return (
    <div className="min-h-screen bg-background font-sans">
      <SEO
        title="Termos de Uso"
        description="Termos e condições para contratação de pacotes e excursões da Paradise Turismo."
      />

      <nav className="bg-[#003366] px-8 lg:px-12 py-6">
        <div className="max-w-[1600px] mx-auto flex items-center justify-between">
          <Logo />
          <Link to="/" className="text-white/80 hover:text-[#00C896] text-sm font-semibold uppercase tracking-wider">
            Início
          </Link>
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-6 py-16 lg:py-24">
        <h1 className="text-4xl lg:text-5xl font-bold text-[#003366] mb-4">Termos de Uso</h1>
        <p className="text-sm text-muted-foreground mb-12">Última atualização: 21 de maio de 2026</p>

        <div className="space-y-8 text-foreground/80 leading-relaxed text-lg">
          <section>
            <h2 className="text-2xl font-bold text-[#003366] mb-3">1. Aceitação dos Termos</h2>
            <p>
              Ao utilizar nosso site e contratar nossos serviços, você concorda integralmente com estes Termos de Uso.
              A Paradise Turismo (LB DE GUSMÃO FILHO, CNPJ: 34.166.438/0001-66) reserva-se o direito de alterar estes
              termos a qualquer momento, com aviso prévio.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#003366] mb-3">2. Serviços Oferecidos</h2>
            <p>
              A Paradise Turismo atua como agência de viagens, intermediando reservas de pacotes turísticos, excursões
              rodoviárias e aéreas, hospedagens, passagens e demais serviços relacionados ao turismo.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#003366] mb-3">3. Reservas e Pagamentos</h2>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>A reserva é confirmada apenas após o pagamento do sinal ou valor integral, conforme contrato.</li>
              <li>Os preços podem sofrer alterações sem aviso prévio até a confirmação da reserva.</li>
              <li>Formas de pagamento aceitas: PIX, cartão de crédito, transferência bancária e boleto.</li>
              <li>O parcelamento está sujeito às condições vigentes no momento da contratação.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#003366] mb-3">4. Cancelamentos e Reembolsos</h2>
            <p>
              As condições de cancelamento variam conforme o pacote contratado e a antecedência da solicitação. Em
              geral:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>Mais de 30 dias antes: devolução de até 80% do valor pago</li>
              <li>Entre 15 e 30 dias: devolução de até 50%</li>
              <li>Menos de 15 dias: sem direito a reembolso, salvo casos previstos em lei</li>
            </ul>
            <p className="mt-3">
              Taxas administrativas, passagens emitidas e serviços não reembolsáveis seguem as regras de cada fornecedor.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#003366] mb-3">5. Responsabilidades do Cliente</h2>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>Apresentar documentos válidos para a viagem (RG, passaporte, vistos quando necessário)</li>
              <li>Cumprir horários e itinerários estabelecidos</li>
              <li>Respeitar regras de conduta durante a viagem</li>
              <li>Contratar seguro viagem quando recomendado</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#003366] mb-3">6. Limitação de Responsabilidade</h2>
            <p>
              A Paradise Turismo atua como intermediária e não se responsabiliza por eventos de força maior, atrasos
              ou cancelamentos de fornecedores (companhias aéreas, hotéis, etc.). Recomendamos sempre a contratação
              de seguro viagem.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#003366] mb-3">7. Foro</h2>
            <p>
              Fica eleito o foro da Comarca de Recife/PE para dirimir quaisquer questões oriundas destes termos.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#003366] mb-3">8. Contato</h2>
            <p>
              Dúvidas sobre estes termos podem ser enviadas para contato@viagensparadise.com.br ou pelo telefone
              (81) 98229-6400.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Terms;
