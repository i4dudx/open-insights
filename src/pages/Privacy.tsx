import { Footer } from "@/components/Footer";
import { Logo } from "@/components/Logo";
import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";

const Privacy = () => {
  return (
    <div className="min-h-screen bg-background font-sans">
      <SEO
        title="Política de Privacidade"
        description="Saiba como a Paradise Turismo coleta, usa e protege seus dados pessoais."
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
        <h1 className="text-4xl lg:text-5xl font-bold text-[#003366] mb-4">Política de Privacidade</h1>
        <p className="text-sm text-muted-foreground mb-12">Última atualização: 21 de maio de 2026</p>

        <div className="prose prose-lg max-w-none space-y-8 text-foreground/80 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-[#003366] mb-3">1. Introdução</h2>
            <p>
              A Paradise Turismo (LB DE GUSMÃO FILHO, CNPJ: 34.166.438/0001-66) valoriza a sua privacidade e está
              comprometida em proteger os dados pessoais dos seus clientes e visitantes, em conformidade com a Lei
              Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018).
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#003366] mb-3">2. Dados que Coletamos</h2>
            <p>Coletamos as seguintes informações quando você interage com nossos serviços:</p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>Nome completo, CPF e RG (para emissão de passagens e reservas)</li>
              <li>E-mail e telefone (para contato e envio de informações)</li>
              <li>Endereço (para faturamento)</li>
              <li>Dados de pagamento (processados por meios seguros)</li>
              <li>Preferências de viagem e histórico de reservas</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#003366] mb-3">3. Como Usamos seus Dados</h2>
            <p>Utilizamos suas informações para:</p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>Processar reservas, pagamentos e emitir documentos de viagem</li>
              <li>Comunicar informações sobre suas excursões e roteiros</li>
              <li>Enviar novidades, promoções e conteúdos (mediante consentimento)</li>
              <li>Cumprir obrigações legais e regulatórias</li>
              <li>Melhorar nossos serviços e experiência do cliente</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#003366] mb-3">4. Compartilhamento de Dados</h2>
            <p>
              Seus dados podem ser compartilhados apenas com parceiros essenciais à prestação dos serviços, como
              companhias aéreas, hotéis, transportadoras e operadoras de turismo. Não vendemos seus dados a terceiros.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#003366] mb-3">5. Seus Direitos</h2>
            <p>Você tem direito a:</p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>Acessar, corrigir ou excluir seus dados pessoais</li>
              <li>Revogar o consentimento a qualquer momento</li>
              <li>Solicitar a portabilidade dos seus dados</li>
              <li>Ser informado sobre o uso e compartilhamento de suas informações</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#003366] mb-3">6. Segurança</h2>
            <p>
              Adotamos medidas técnicas e organizacionais para proteger seus dados contra acesso não autorizado, perda
              ou divulgação indevida.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-[#003366] mb-3">7. Contato</h2>
            <p>
              Para exercer seus direitos ou esclarecer dúvidas sobre esta política, entre em contato:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>E-mail: contato@viagensparadise.com.br</li>
              <li>Telefone: (81) 98229-6400</li>
            </ul>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Privacy;
