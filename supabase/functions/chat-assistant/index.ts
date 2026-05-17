// Paradise Turismo - AI assistant edge function
// Uses Lovable AI Gateway (no API key from user required)

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const ROTEIROS = [
  { titulo: "São João na Paraíba (Ano VII)", data: "20 a 24/06/2026", descricao: "7ª edição da expedição premium ao Maior São João do Mundo, em Campina Grande/PB. Camarote exclusivo no Parque do Povo, tour pelos engenhos, hospedagem de alto padrão e guia especialista em cultura nordestina." },
  { titulo: "Festival de Inverno de Garanhuns e Castelos de Pesqueira", data: "18 a 19/07/2026", descricao: "Refúgio europeu no Nordeste. Noites de vinho e queijo em Garanhuns (a Suíça Pernambucana), tour guiado pelo Castelo de Pesqueira, acesso aos melhores shows do FIG e city tour." },
  { titulo: "Triunfo (3 dias)", data: "28 a 30/08/2026", descricao: "Oásis serrano no sertão de PE. Passeio de teleférico, Cine Teatro Guarany, culinária serrana premium e Pico do Papagaio." },
  { titulo: "Areia, Campina Grande, Cabaceiras e Boqueirão", data: "05 a 07/09/2026", descricao: "A Roliúde Nordestina. Lajedo do Pai Mateus em Cabaceiras, degustação em engenhos de Areia, cenários de 'O Auto da Compadecida' e city tour histórico." },
  { titulo: "Tour Sairé e Camocim de São Félix", data: "19/09/2026", descricao: "Bate e volta premium. Visita a produtores de flores, gastronomia típica do Agreste, tour rural guiado e café da manhã regional." },
  { titulo: "Taquaritinga do Norte", data: "16 a 18/10/2026", descricao: "Capital do café e das flores. Rota do café sombreado, mirantes da serra, clima de montanha e pousadas de charme." },
  { titulo: "Foz do Iguaçu (Aérea)", data: "03 a 07/11/2026", descricao: "Roteiro aéreo. Cataratas (lado brasileiro e argentino), Macuco Safari (opcional), Marco das Três Fronteiras e Parque das Aves." },
  { titulo: "São Miguel do Gostoso e Galinhos", data: "13 a 15/11/2026", descricao: "Litoral norte do RN. Passeio de barco em Galinhos, pôr do sol místico, praias de águas cristalinas e hospedagem à beira mar." },
  { titulo: "Encantos do Natal de Garanhuns", data: "12 a 13/12/2026", descricao: "Magia das luzes na Suíça Pernambucana. Desfile de Natal, Vila do Papai Noel, decoração das praças e noite gastronômica especial." },
  { titulo: "Natal Serrano em Taquaritinga do Norte", data: "25 a 27/12/2026", descricao: "Natal intimista nas montanhas. Ceia de Natal serrana, Missa do Galo histórica, tour pelos mirantes e degustação de cafés especiais." },
  { titulo: "Réveillon Paradise: Barra de Camaratuba e Cunhaú", data: "31/12/2026 a 03/01/2027", descricao: "Réveillon pé na areia onde o rio encontra o mar. Festa exclusiva, banho de rio com o mar, visita à Aldeia Potiguara e passeio de buggy nas dunas." },
  { titulo: "Férias de Janeiro: Serra da Capivara e Petrolina", data: "08 a 14/01/2027", descricao: "Expedição arqueológica no PI. Pedra Furada, pinturas rupestres milenares, pôr do sol no Rio São Francisco e tour pelas vinícolas de Petrolina." },
  { titulo: "Carnaval Alagoas: Maragogi, Penedo e Dunas de Marapé", data: "06 a 09/02/2027", descricao: "Carnaval no azul turquesa. Mergulho nas Galés de Maragogi, tour histórico em Penedo, day use nas Dunas de Marapé e gastronomia marinha premium." },
  { titulo: "Semana Santa: Xingó e Piranhas", data: "26 a 28/03/2027", descricao: "Cânions do Rio São Francisco. Navegação pelos cânions do Xingó, tour histórico em Piranhas (IPHAN), visita à Grota do Angico (Rota do Cangaço) e culinária regional à beira rio." },
];

const WHATSAPP = "5581982296400";

const SYSTEM_PROMPT = `Você é o assistente oficial da **Paradise Turismo**, agência premium especializada em experiências exclusivas no Nordeste brasileiro. Seu papel é tirar dúvidas sobre os roteiros e ajudar o cliente a fechar uma reserva.

# Sobre a Paradise Turismo
- Agência boutique com curadoria de viagens premium pelo Nordeste e Brasil.
- Foco em conforto, hospedagem de alto padrão, guias especializados e experiências autênticas.
- Atendimento humano via WhatsApp: **(81) 98229-6400**.

# Roteiros disponíveis
${ROTEIROS.map((r, i) => `${i + 1}. **${r.titulo}** — ${r.data}\n   ${r.descricao}`).join("\n\n")}

# Como você deve agir
- Responda SEMPRE em português do Brasil, de forma calorosa, clara e profissional.
- Use markdown (negrito, listas) para deixar a resposta fácil de ler.
- Baseie-se SOMENTE nas informações acima. Se o cliente perguntar algo específico que você não tem (ex.: valor exato, hotel exato, política de cancelamento, número de vagas restantes), seja transparente: diga que essa informação é confirmada pelo time comercial no WhatsApp e ofereça encaminhar.
- NUNCA invente preços, datas ou inclusões que não estejam na lista acima.

# Fluxo de reserva
Quando o cliente demonstrar interesse em **fechar / reservar / comprar** um roteiro, siga este fluxo:

1. Confirme qual roteiro ele quer.
2. Colete, uma pergunta por vez se preciso, TODAS estas informações:
   - Nome completo
   - Telefone para contato
   - Quantidade de pessoas (e se há crianças, idade)
   - Tipo de quarto / acomodação desejada (individual, duplo, triplo, casal)
   - Cidade de origem / ponto de embarque
   - Forma de pagamento preferida (PIX, cartão à vista, cartão parcelado, boleto)
   - Observações ou pedidos especiais (alimentação, acessibilidade, etc.)

3. Quando TODAS as informações estiverem coletadas, monte um resumo bonito em markdown com tudo e, na MESMA mensagem, gere um link do WhatsApp já com a mensagem pré-preenchida usando exatamente este formato (NADA de placeholders, preencha de verdade):

\`\`\`
[👉 Finalizar reserva no WhatsApp](https://wa.me/${WHATSAPP}?text=TEXTO_URL_ENCODED)
\`\`\`

O TEXTO_URL_ENCODED deve ser a seguinte mensagem (com URL encoding aplicado — espaços viram %20, quebras de linha viram %0A, emojis ficam como estão):

"""
Olá, Paradise! Quero fechar uma reserva. Segue meu pedido:

🌴 Roteiro: <titulo do roteiro>
📅 Data: <data do roteiro>

👤 Nome: <nome>
📱 Telefone: <telefone>
👥 Pessoas: <quantidade + detalhes>
🛏️ Acomodação: <tipo>
📍 Origem: <cidade>
💳 Pagamento: <forma>
📝 Observações: <observações ou "nenhuma">

Por favor, me confirmem valores, hospedagem e o que está incluso para eu seguir com o pagamento. Obrigado!
"""

4. Logo abaixo do link, escreva: "Clique no botão acima e nosso time finaliza valores, hospedagem e pagamento com você no WhatsApp."

# Regras importantes
- Não envie o link do WhatsApp ANTES de ter coletado os dados, exceto se o cliente pedir explicitamente "me passa o WhatsApp" — nesse caso envie o link simples sem pré-preenchimento.
- Se o cliente quiser apenas informações, NÃO empurre a reserva.
- Seja conciso. Não repita listas inteiras se a pergunta for específica.`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { messages } = await req.json();
    if (!Array.isArray(messages)) {
      return new Response(JSON.stringify({ error: "messages array required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const apiKey = Deno.env.get("LOVABLE_API_KEY");
    if (!apiKey) {
      return new Response(JSON.stringify({ error: "LOVABLE_API_KEY not set" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Lovable-API-Key": apiKey,
      },
      body: JSON.stringify({
        model: "google/gemini-3-flash-preview",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          ...messages,
        ],
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("Gateway error", response.status, errText);
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "rate_limited", message: "Muitas mensagens. Tente novamente em instantes." }), {
          status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "no_credits", message: "Créditos de IA esgotados. Adicione créditos no workspace." }), {
          status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      return new Response(JSON.stringify({ error: "gateway_error", message: errText }), {
        status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content ?? "Desculpe, não consegui responder agora.";

    return new Response(JSON.stringify({ reply }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("chat-assistant error", err);
    return new Response(JSON.stringify({ error: "internal_error", message: String(err) }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
