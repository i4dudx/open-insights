import saoJoao1 from "@/assets/sao-joao-1.png";
import saoJoao2 from "@/assets/sao-joao-2.png";
import saoJoao3 from "@/assets/sao-joao-3.png";
import saoJoao4 from "@/assets/sao-joao-4.png";
import saoJoao5 from "@/assets/sao-joao-5.png";
import blogSaoJoao1 from "@/assets/blog-sao-joao-1.png";
import blogSaoJoao2 from "@/assets/blog-sao-joao-2.png";
import blogSaoJoao3 from "@/assets/blog-sao-joao-3.png";
import blogSaoJoao4 from "@/assets/blog-sao-joao-4.png";
import gallerySaoJoao from "@/assets/gallery-sao-joao.jpg";
import galleryGaranhuns from "@/assets/gallery-garanhuns.jpg";
import galleryTriunfo from "@/assets/gallery-triunfo.jpg";
import galleryBoqueirao from "@/assets/gallery-boqueirao.jpg";
import gallerySaire from "@/assets/gallery-saire.jpg";
import galleryTaquaritinga from "@/assets/gallery-taquaritinga.jpg";
import fozDoIguacu from "@/assets/foz-do-iguacu.png";
import fozIguacu1 from "@/assets/foz-iguacu-1.png";
import fozIguacu2 from "@/assets/foz-iguacu-2.png";
import fozIguacu3 from "@/assets/foz-iguacu-3.png";
import fozIguacu4 from "@/assets/foz-iguacu-4.png";
import fozIguacuCover from "@/assets/foz-iguacu-cover.png";
import saoMiguelGostoso from "@/assets/sao-miguel-gostoso.png";
import natalGaranhuns from "@/assets/natal-garanhuns.png";
import natalTaquaritinga from "@/assets/natal-taquaritinga.png";
import reveillonCamaratuba from "@/assets/reveillon-camaratuba.png";
import serraDaCapivara from "@/assets/serra-da-capivara.png";
import maragogi from "@/assets/maragogi.png";

export interface DestinationContent {
  slug: string;
  title: string;
  date: string;
  description: string;
  history: string;
  heroImage: string;
  highlights: string[];
  gallery: string[];
}

export const destinationsData: DestinationContent[] = [
  {
    slug: "sao-joao-paraiba",
    title: "São João na Paraíba 2026 – Ano VIII",
    date: "20 a 24/06/2026",
    description: "05 dias de muito São Jorro e Forró por Ingá, Alagoa Grande, Areia, Bananeiras, Borborema e Campina Grande.",
    history: `📍 INGÁ, ALAGOA GRANDE, AREIA, BANANEIRAS, BORBOREMA, CAMPINA GRANDE E GALANTE PB

📅 20 A 24 DE JUNHO DE 2026

⏰ HORA E LOCAIS DE EMBARQUE:
06:00h - EXTRA DE CANDEIAS
06:15h - MAC DONALDS DE PIEDADE
06:30h - PRACINHA DE BOA VIAGEM
07:00h - PRAÇA DO DERBY – LANCHONETE SUBWAY

⚠️ PROGRAMAÇÃO:

PRIMEIRO DIA - 20.06.2026:
🏞️ RECIFE - INGÁ – SÍTIO ARQUEOLÓGICO DA PEDRA DO INGÁ – MEMORIAL DO CUSCUZ COM FORRÓ PÉ DE SERRA – ALAGOA GRANDE – POUSADA DO PANDEIRO – JANTAR (OPCIONAL) E PERNOITE
* Visitaremos o Sítio e Museu Arqueológico da Pedra do Ingá e o Memorial do Cuscuz com forrozinho pé de serra com Dona Lia.
* IMPORTANTE: Show de Flávio José em Bananeiras (Transporte opcional disponível).

SEGUNDO DIA - 21.06:
🏡 POUSADA – TOUR EM AREIA COM GUIA LOCAL – RESTAURANTE MATUTO ADAPTADO COM FORRÓ PÉ DE SERRA – JANTAR INCLUSO NA CASA DE EVENTOS ZEZA DA PÁ VIRADA – POUSADA - PERNOITE
* Tour cultural em Areia, visitando Engenho Triunfo(ingresso opcional), Casa do Doce e Centro Histórico.
* À noite, forró pé de serra na Casa de Eventos Zeza da Pá Virada, com jantar incluso.

TERCEIRO DIA - 22.06:
🚐 POUSADA – VISITA A BANANEIRAS COM JARDINEIRA DO FORRÓ – SÃO JOÃO VESPERTINO EM BORBOREMA – RETORNO À POUSADA - PERNOITE
* Passeio pela encantadora Bananeiras na Jardineira do Forró.
* À tarde, São João vespertino em Borborema com festival de quadrilha.

QUARTO DIA - 23.06:
🚍 POUSADA – TOUR NA JARDINEIRA DO FORRÓ EM ALAGOA GRANDE – TARDE E NOITE NA VILA SÍTIO SÃO JOÃO E PARQUE DO POVO EM CAMPINA GRANDE – POUSADA
* Tour forrozeiro em Alagoa Grande na Jardineira do Forró.
* À tarde e noite, São João no Parque do Povo e Vila Sítio São João em Campina Grande.

QUINTO DIA - 24.06:
🏠 POUSADA – DISTRITO DE GALANTE – RECIFE
* Visita ao distrito de Galante, polo tradicional do São João de Campina Grande.
* Partida para Recife às 15h.`,
    heroImage: gallerySaoJoao,
    highlights: [
      "Jardineira do Forró em Alagoa Grande e Bananeiras",
      "Noite Junina na Casa Zeza da Pá Virada (Jantar Incluso)",
      "Vila Sítio São João e Parque do Povo em Campina Grande",
      "Sítio Arqueológico da Pedra do Ingá",
      "Tour Cultural em Areia com Guia Local",
      "Brinde: Bolsa Sacola + Camisa do São João"
    ],
    gallery: [saoJoao1, saoJoao2, saoJoao3, saoJoao4, saoJoao5, blogSaoJoao1, blogSaoJoao2, blogSaoJoao3, blogSaoJoao4]
  },
  {
    slug: "festival-inverno-garanhuns",
    title: "Festival de Inverno de Garanhuns e Castelos de Pesqueira",
    date: "18 a 19/07/2026",
    description: "Um refúgio europeu sob o céu do Nordeste. Noites de vinho em Garanhuns e a arquitetura mística dos Castelos de pedra.",
    history: "Garanhuns, conhecida como a Suíça Pernambucana, transforma-se durante o Festival de Inverno. Nossa curadoria une a efervescência cultural do FIG com o mistério e a beleza dos Castelos de Pesqueira, uma obra arquitetônica singular no coração do agreste.",
    heroImage: galleryGaranhuns,
    highlights: ["Noite de Vinhos e Queijos", "Tour Guiado pelo Castelo de Pesqueira", "Acesso aos Melhores Shows do FIG", "City Tour nos Pontos Turísticos de Garanhuns"],
    gallery: [
      "https://images.unsplash.com/photo-1601581875309-fafbf2d3ed3a?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1516528387618-afa90b13e000?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    slug: "triunfo",
    title: "Triunfo (3 dias)",
    date: "28 a 30/08/2026",
    description: "Oásis no Sertão. Contemple a vista do teleférico e o charme das pousadas históricas nesta cidade serrana inesquecível.",
    history: "Localizada no ponto mais alto de Pernambuco, Triunfo é um milagre verde em meio ao semiárido. O Cine Teatro Guarany e o teleférico são apenas o começo de uma jornada que mergulha na história do cangaço e na beleza das serras.",
    heroImage: galleryTriunfo,
    highlights: ["Passeio de Teleférico", "Visita ao Cine Teatro Guarany", "Culinária Serrana Premium", "Visita ao Pico do Papagaio"],
    gallery: [
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1516528387618-afa90b13e000?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    slug: "areia-campina-cabaceiras-boqueirao",
    title: "Areia, Campina Grande, Cabaceiras e Boqueirão",
    date: "05 a 07/09/2026",
    description: "A Roliúde Nordestina. Dos engenhos históricos de Areia aos lajedos cinematográficos de Cabaceiras.",
    history: "Este roteiro celebra a identidade paraibana. Da umidade fértil da Serra da Borborema em Areia, terra de grandes escritores e engenhos, ao cenário árido e cinematográfico de Cabaceiras, onde o Lajedo do Pai Mateus guarda segredos milenares.",
    heroImage: galleryBoqueirao,
    highlights: ["Lajedo do Pai Mateus em Cabaceiras", "Degustação em Engenhos de Areia", "Cenários de 'O Auto da Compadecida'", "City Tour Histórico"],
    gallery: [
      galleryBoqueirao,
      "https://images.unsplash.com/photo-1563823214126-6466f28242a8?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1509315811347-67fd033d41cb?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    slug: "saire-camocim",
    title: "Tour Sairé e Camocim de São Félix",
    date: "19/09/2026",
    description: "Bate e volta premium. Uma imersão na cultura e nos sabores do Agreste.",
    history: "Sairé e Camocim de São Félix guardam a essência da produção rural do Agreste. Neste roteiro de um dia, conectamos nossos viajantes com a produção de flores e frutas, finalizando com a gastronomia típica da região.",
    heroImage: gallerySaire,
    highlights: ["Visita a Produtores de Flores", "Gastronomia Típica", "Tour Rural Guiado", "Experiência de Café da Manhã Regional"],
    gallery: [
      gallerySaire,
      "https://images.unsplash.com/photo-1516528387618-afa90b13e000?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    slug: "taquaritinga",
    title: "Taquaritinga do Norte",
    date: "16 a 18/10/2026",
    description: "A capital do café e das flores. Sinta o clima das montanhas e a hospitalidade serrana.",
    history: "Taquaritinga do Norte é o destino para quem busca tranquilidade e ar puro. O café cultivado na sombra e a arquitetura charmosa da cidade compõem um cenário perfeito para desconectar e relaxar.",
    heroImage: galleryTaquaritinga,
    highlights: ["Rota do Café Sombreado", "Mirantes da Serra", "Clima de Montanha", "Hospitalidade em Pousadas de Charme"],
    gallery: [
      galleryTaquaritinga,
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    slug: "foz-do-iguacu",
    title: "Foz do Iguaçu (Aérea)",
    date: "03 a 07/11/2026",
    description: "Contemple a força das águas. Uma das sete maravilhas da natureza vivida com suporte completo da Paradise.",
    history: "As Cataratas do Iguaçu transcendem a ideia comum de turismo. É uma experiência de conexão com a natureza em sua forma mais poderosa. Nosso roteiro aéreo garante que cada momento seja aproveitado com o máximo de conforto.",
    heroImage: fozIguacuCover,
    highlights: ["Cataratas (Lado Brasileiro e Argentino)", "Macuco Safari (Opcional)", "Marco das Três Fronteiras", "Parque das Aves"],
    gallery: [
      fozIguacu1,
      fozIguacu2,
      fozIguacu3,
      fozIguacu4,
      fozDoIguacu
    ]
  },
  {
    slug: "sao-miguel-gostoso",
    title: "São Miguel do Gostoso e Galinhos",
    date: "13 a 15/11/2026",
    description: "Pôr do sol, redes ao vento e praias desertas. Onde o sossego encontra o paraíso azul.",
    history: "No litoral norte potiguar, São Miguel do Gostoso e Galinhos oferecem um refúgio da agitação. Galinhos, com seu acesso restrito por barco e charretes, é um dos últimos paraísos intocados do Brasil.",
    heroImage: saoMiguelGostoso,
    highlights: ["Passeio de Barco em Galinhos", "Pôr do Sol Místico", "Praias de Águas Cristalinas", "Hospedagem à Beira Mar"],
    gallery: [
      saoMiguelGostoso,
      "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    slug: "natal-garanhuns",
    title: "Encantos do Natal de Garanhuns",
    date: "12 a 13/12/2026",
    description: "A magia das luzes na Suíça Pernambucana. Um natal serrano emocionante para toda a família.",
    history: "O Natal de Garanhuns tornou-se um dos maiores eventos natalinos do Brasil. A cidade se ilumina e o clima frio da serra cria a atmosfera perfeita para celebrar o Natal.",
    heroImage: natalGaranhuns,
    highlights: ["Desfile de Natal", "Vila de Papai Noel", "Decoração das Praças", "Noite Gastronômica Especial"],
    gallery: [
      natalGaranhuns,
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1601581875309-fafbf2d3ed3a?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    slug: "natal-taquaritinga",
    title: "Natal Serrano em Taquaritinga do Norte",
    date: "25 a 27/12/2026",
    description: "Celebre o Natal com o frescor da serra e a tranquilidade que só as montanhas oferecem.",
    history: "Para quem prefere um Natal mais intimista e tranquilo, Taquaritinga do Norte é o refúgio ideal. As luzes de Natal na praça central e a vista das serras oferecem um cenário de paz e renovação.",
    heroImage: natalTaquaritinga,
    highlights: ["Ceia de Natal Serrana", "Missa do Galo Histórica", "Tour pelos Mirantes", "Degustação de Cafés Especiais"],
    gallery: [
      natalTaquaritinga,
      "https://images.unsplash.com/photo-1516528387618-afa90b13e000?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    slug: "reveillon-camaratuba",
    title: "Réveillon Paradise: Barra de Camaratuba e Cunhaú",
    date: "31/12/2026 a 03/01/2027",
    description: "Inicie 2027 onde o rio encontra o mar. Um réveillon pé na areia com energia renovada.",
    history: "A Paradise escolheu um dos destinos mais vibrantes para saudar o novo ano. Barra de Camaratuba une a força da cultura indígena Potiguara com praias selvagens.",
    heroImage: reveillonCamaratuba,
    highlights: ["Festa de Réveillon Exclusiva", "Banho de Rio no Encontro com o Mar", "Visita a Aldeia Potiguara", "Passeio de Buggy nas Dunas"],
    gallery: [
      reveillonCamaratuba,
      "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1605722243979-fe0be8158232?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    slug: "serra-da-capivara",
    title: "Férias de Janeiro: Serra da Capivara e Petrolina",
    date: "08 a 14/01/2027",
    description: "Expedição Arqueológica. Das pinturas rupestres milenares ao pôr do sol místico na Pedra Furada (PI).",
    history: "A Serra da Capivara é um museu a céu aberto da humanidade. Juntamente com a modernidade de Petrolina e o Rio São Francisco, este roteiro é uma viagem no tempo.",
    heroImage: serraDaCapivara,
    highlights: ["Visita à Pedra Furada", "Pinturas Rupestres Milenares", "Pôr do Sol no Rio São Francisco", "Tour pelas Vinícolas de Petrolina"],
    gallery: [
      serraDaCapivara,
      "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1512428559083-a401c4383f65?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    slug: "carnaval-alagoas",
    title: "Carnaval Alagoas: Maragogi, Penedo e Dunas de Marapé",
    date: "06 a 09/02/2027",
    description: "Troque a folia pelo azul turquesa. Mergulhe nas Galés de Maragogi e na história colonial de Penedo.",
    history: "Alagoas oferece o Carnaval dos sonhos para quem quer fugir da multidão. Das famosas Galés de Maragogi ao charme histórico de Penedo, nas margens do Velho Chico.",
    heroImage: maragogi,
    highlights: ["Mergulho nas Galés de Maragogi", "Tour Histórico em Penedo", "Day Use em Dunas de Marapé", "Gastronomia Marinha Premium"],
    gallery: [
      maragogi,
      "https://images.unsplash.com/photo-1605722243979-fe0be8158232?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    slug: "semana-santa-xingo",
    title: "Semana Santa: Xingó e Piranhas",
    date: "26 a 28/03/2027",
    description: "Navegue pelos cânions do Rio São Francisco. A grandiosidade do sertão em um roteiro épico.",
    history: "A Semana Santa em Piranhas e nos Cânions do Xingó é uma experiência única. A cidade de Piranhas, tombada pelo IPHAN, nos transporta para o tempo do Cangaço.",
    heroImage: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=2000",
    highlights: ["Navegação pelos Cânions do Xingó", "Tour Histórico em Piranhas", "Visita ao Grota do Angico (Rota do Cangaço)", "Culinária Regional à Beira Rio"],
    gallery: [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1598439210625-5067c578f3f6?auto=format&fit=crop&q=80&w=800"
    ]
  }
];
