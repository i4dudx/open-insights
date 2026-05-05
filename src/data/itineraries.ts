export interface Itinerary {
  id: number;
  titulo: string;
  inicio: string;
  fim: string;
  duracao: number;
  slug: string;
  imagem: string;
  local: string;
  description: string;
  history?: string;
  highlights?: string[];
  gallery?: string[];
}

export const itineraries: Itinerary[] = [
  {
    id: 1,
    titulo: "São João na Paraíba (Ano VII)",
    inicio: "2026-06-20",
    fim: "2026-06-24",
    duracao: 5,
    slug: "sao-joao-paraiba",
    imagem: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=1200",
    local: "Campina Grande, PB",
    description: "Viva a 7ª edição da expedição que é referência em conforto no Maior São João do Mundo. Sinta o pulsar do triângulo no Parque do Povo com exclusividade VIP.",
    history: "Em sua sétima edição, nossa expedição para o São João de Campina Grande consolidou-se como a escolha premium para quem busca vivenciar a maior festa junina do mundo sem abrir mão do conforto. Desde a nossa primeira edição, buscamos os melhores acessos e as experiências mais autênticas da cultura paraibana.",
    highlights: ["Camarote Exclusivo no Parque do Povo", "Tour pelos Engenhos da Região", "Hospedagem de Alto Padrão", "Guia Especialista em Cultura Nordestina"],
    gallery: [
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1509315811347-67fd033d41cb?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1563823214126-6466f28242a8?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: 2,
    titulo: "Festival de Inverno de Garanhuns e Castelos de Pesqueira",
    inicio: "2026-07-18",
    fim: "2026-07-19",
    duracao: 2,
    slug: "festival-inverno-garanhuns",
    imagem: "https://images.unsplash.com/photo-1601581875309-fafbf2d3ed3a?auto=format&fit=crop&q=80&w=1200",
    local: "Garanhuns, PE",
    description: "Um refúgio europeu sob o céu do Nordeste. Noites de vinho em Garanhuns e a arquitetura mística dos Castelos de pedra.",
    history: "Garanhuns, conhecida como a Suíça Pernambucana, transforma-se durante o Festival de Inverno. Nossa curadoria une a efervescência cultural do FIG com o mistério e a beleza dos Castelos de Pesqueira, uma obra arquitetônica singular no coração do agreste.",
    highlights: ["Noite de Vinhos e Queijos", "Tour Guiado pelo Castelo de Pesqueira", "Acesso aos Melhores Shows do FIG", "City Tour nos Pontos Turísticos de Garanhuns"],
    gallery: [
      "https://images.unsplash.com/photo-1601581875309-fafbf2d3ed3a?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1516528387618-afa90b13e000?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: 3,
    titulo: "Triunfo (3 dias)",
    inicio: "2026-08-28",
    fim: "2026-08-30",
    duracao: 3,
    slug: "triunfo",
    imagem: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=1200",
    local: "Triunfo, PE",
    description: "Oásis no Sertão. Contemple a vista do teleférico e o charme das pousadas históricas nesta cidade serrana inesquecível.",
    history: "Localizada no ponto mais alto de Pernambuco, Triunfo é um milagre verde em meio ao semiárido. O Cine Teatro Guarany e o teleférico são apenas o começo de uma jornada que mergulha na história do cangaço e na beleza das serras.",
    highlights: ["Passeio de Teleférico", "Visita ao Cine Teatro Guarany", "Culinária Serrana Premium", "Visita ao Pico do Papagaio"],
    gallery: [
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1516528387618-afa90b13e000?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: 4,
    titulo: "Areia, Campina Grande e Cabaceiras",
    inicio: "2026-09-05",
    fim: "2026-09-07",
    duracao: 3,
    slug: "areia-campina-cabaceiras",
    imagem: "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?auto=format&fit=crop&q=80&w=1200",
    local: "Paraíba",
    description: "A Roliúde Nordestina. Dos engenhos históricos de Areia aos lajedos cinematográficos de Cabaceiras.",
    history: "Este roteiro celebra a identidade paraibana. Da umidade fértil da Serra da Borborema em Areia, terra de grandes escritores e engenhos, ao cenário árido e cinematográfico de Cabaceiras, onde o Lajedo do Pai Mateus guarda segredos milenares.",
    highlights: ["Lajedo do Pai Mateus em Cabaceiras", "Degustação em Engenhos de Areia", "Cenários de 'O Auto da Compadecida'", "City Tour Histórico"],
    gallery: [
      "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1563823214126-6466f28242a8?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1509315811347-67fd033d41cb?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: 5,
    titulo: "Tour Sairé e Camocim de São Félix",
    inicio: "2026-09-19",
    fim: "2026-09-19",
    duracao: 1,
    slug: "saire-camocim",
    imagem: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1200",
    local: "Sairé, PE",
    description: "Bate e volta premium. Uma imersão na cultura e nos sabores do Agreste.",
    history: "Sairé e Camocim de São Félix guardam a essência da produção rural do Agreste. Neste roteiro de um dia, conectamos nossos viajantes com a produção de flores e frutas, finalizando com a gastronomia típica da região.",
    highlights: ["Visita a Produtores de Flores", "Gastronomia Típica", "Tour Rural Guiado", "Experiência de Café da Manhã Regional"],
    gallery: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1516528387618-afa90b13e000?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: 6,
    titulo: "Taquaritinga do Norte",
    inicio: "2026-10-16",
    fim: "2026-10-18",
    duracao: 3,
    slug: "taquaritinga",
    imagem: "https://images.unsplash.com/photo-1516528387618-afa90b13e000?auto=format&fit=crop&q=80&w=1200",
    local: "Taquaritinga do Norte, PE",
    description: "A capital do café e das flores. Sinta o clima das montanhas e a hospitalidade serrana.",
    history: "Taquaritinga do Norte é o destino para quem busca tranquilidade e ar puro. O café cultivado na sombra e a arquitetura charmosa da cidade compõem um cenário perfeito para desconectar e relaxar.",
    highlights: ["Rota do Café Sombreado", "Mirantes da Serra", "Clima de Montanha", "Hospitalidade em Pousadas de Charme"],
    gallery: [
      "https://images.unsplash.com/photo-1516528387618-afa90b13e000?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: 7,
    titulo: "Foz do Iguaçu (Aérea)",
    inicio: "2026-11-03",
    fim: "2026-11-07",
    duracao: 5,
    slug: "foz-do-iguacu",
    imagem: "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&q=80&w=1200",
    local: "Foz do Iguaçu, PR",
    description: "Contemple a força das águas. Uma das sete maravilhas da natureza vivida com suporte completo da Paradise.",
    history: "As Cataratas do Iguaçu transcendem a ideia comum de turismo. É uma experiência de conexão com a natureza em sua forma mais poderosa. Nosso roteiro aéreo garante que cada momento seja aproveitado com o máximo de conforto, das trilhas às compras no Paraguai e Argentina.",
    highlights: ["Cataratas (Lado Brasileiro e Argentino)", "Macuco Safari (Opcional)", "Marco das Três Fronteiras", "Parque das Aves"],
    gallery: [
      "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1512428559083-a401c4383f65?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1544989164-1fbc96739988?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: 8,
    titulo: "São Miguel do Gostoso e Galinhos",
    inicio: "2026-11-13",
    fim: "2026-11-15",
    duracao: 3,
    slug: "sao-miguel-gostoso",
    imagem: "https://images.unsplash.com/photo-1605722243979-fe0be8158232?auto=format&fit=crop&q=80&w=1200",
    local: "Rio Grande do Norte",
    description: "Pôr do sol, redes ao vento e praias desertas. Onde o sossego encontra o paraíso azul.",
    history: "No litoral norte potiguar, São Miguel do Gostoso e Galinhos oferecem um refúgio da agitação. Galinhos, com seu acesso restrito por barco e charretes, é um dos últimos paraísos intocados do Brasil.",
    highlights: ["Passeio de Barco em Galinhos", "Pôr do Sol Místico", "Praias de Águas Cristalinas", "Hospedagem à Beira Mar"],
    gallery: [
      "https://images.unsplash.com/photo-1605722243979-fe0be8158232?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: 9,
    titulo: "Encantos do Natal de Garanhuns",
    inicio: "2026-12-12",
    fim: "2026-12-13",
    duracao: 2,
    slug: "natal-garanhuns",
    imagem: "https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&q=80&w=1200",
    local: "Garanhuns, PE",
    description: "A magia das luzes na Suíça Pernambucana. Um natal serrano emocionante para toda a família.",
    history: "O Natal de Garanhuns tornou-se um dos maiores eventos natalinos do Brasil. A cidade se ilumina e o clima frio da serra cria a atmosfera perfeita para celebrar o Natal com um toque europeu no coração do Nordeste.",
    highlights: ["Desfile de Natal", "Vila de Papai Noel", "Decoração das Praças", "Noite Gastronômica Especial"],
    gallery: [
      "https://images.unsplash.com/photo-1512389142860-9c449e58a543?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1601581875309-fafbf2d3ed3a?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: 10,
    titulo: "Natal Serrano em Taquaritinga do Norte",
    inicio: "2026-12-25",
    fim: "2026-12-27",
    duracao: 3,
    slug: "natal-taquaritinga",
    imagem: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1200",
    local: "Taquaritinga do Norte, PE",
    description: "Celebre o Natal com o frescor da serra e a tranquilidade que só as montanhas oferecem.",
    history: "Para quem prefere um Natal mais intimista e tranquilo, Taquaritinga do Norte é o refúgio ideal. As luzes de Natal na praça central e a vista das serras oferecem um cenário de paz e renovação.",
    highlights: ["Ceia de Natal Serrana", "Missa do Galo Histórica", "Tour pelos Mirantes", "Degustação de Cafés Especiais"],
    gallery: [
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1516528387618-afa90b13e000?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: 11,
    titulo: "Réveillon Paradise: Barra de Camaratuba e Cunhaú",
    inicio: "2026-12-31",
    fim: "2027-01-03",
    duracao: 4,
    slug: "reveillon-camaratuba",
    imagem: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=1200",
    local: "Paraíba e Rio Grande do Norte",
    description: "Inicie 2027 onde o rio encontra o mar. Um réveillon pé na areia com energia renovada.",
    history: "A Paradise escolheu um dos destinos mais vibrantes para saudar o novo ano. Barra de Camaratuba une a força da cultura indígena Potiguara com praias selvagens e o encontro mágico do rio com o mar.",
    highlights: ["Festa de Réveillon Exclusiva", "Banho de Rio no Encontro com o Mar", "Visita a Aldeia Potiguara", "Passeio de Buggy nas Dunas"],
    gallery: [
      "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1605722243979-fe0be8158232?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: 12,
    titulo: "Férias de Janeiro: Serra da Capivara e Petrolina",
    inicio: "2027-01-08",
    fim: "2027-01-14",
    duracao: 7,
    slug: "serra-da-capivara",
    imagem: "https://images.unsplash.com/photo-1598439210625-5067c578f3f6?auto=format&fit=crop&q=80&w=1200",
    local: "Piauí e Petrolina",
    description: "Expedição Arqueológica. Das pinturas rupestres milenares ao pôr do sol místico na Pedra Furada (PI).",
    history: "A Serra da Capivara é um museu a céu aberto da humanidade. Juntamente com a modernidade de Petrolina e o Rio São Francisco, este roteiro é uma viagem no tempo que une história pré-histórica e o desenvolvimento atual do sertão.",
    highlights: ["Visita à Pedra Furada", "Pinturas Rupestres Milenares", "Pôr do Sol no Rio São Francisco", "Tour pelas Vinícolas de Petrolina"],
    gallery: [
      "https://images.unsplash.com/photo-1598439210625-5067c578f3f6?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1512428559083-a401c4383f65?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: 13,
    titulo: "Carnaval Alagoas: Maragogi, Penedo e Dunas de Marapé",
    inicio: "2027-02-06",
    fim: "2027-02-09",
    duracao: 4,
    slug: "carnaval-alagoas",
    imagem: "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&q=80&w=1200",
    local: "Alagoas",
    description: "Troque a folia pelo azul turquesa. Mergulhe nas Galés de Maragogi e na história colonial de Penedo.",
    history: "Alagoas oferece o Carnaval dos sonhos para quem quer fugir da multidão. Das famosas Galés de Maragogi ao charme histórico de Penedo, nas margens do Velho Chico, este roteiro é uma imersão na beleza e na história.",
    highlights: ["Mergulho nas Galés de Maragogi", "Tour Histórico em Penedo", "Day Use em Dunas de Marapé", "Gastronomia Marinha Premium"],
    gallery: [
      "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1605722243979-fe0be8158232?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800"
    ]
  },
  {
    id: 14,
    titulo: "Semana Santa: Xingó e Piranhas",
    inicio: "2027-03-26",
    fim: "2027-03-28",
    duracao: 3,
    slug: "semana-santa-xingo",
    imagem: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200",
    local: "Alagoas e Sergipe",
    description: "Navegue pelos cânions do Rio São Francisco. A grandiosidade do sertão em um roteiro épico.",
    history: "A Semana Santa em Piranhas e nos Cânions do Xingó é uma experiência espiritual e de lazer única. A cidade de Piranhas, tombada pelo IPHAN, nos transporta para o tempo do Cangaço, enquanto os Cânions mostram a grandiosidade da engenharia humana e natural.",
    highlights: ["Navegação pelos Cânions do Xingó", "Tour Histórico em Piranhas", "Visita ao Grota do Angico (Rota do Cangaço)", "Culinária Regional à Beira Rio"],
    gallery: [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1598439210625-5067c578f3f6?auto=format&fit=crop&q=80&w=800"
    ]
  }
];
