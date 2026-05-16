import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Search, Calendar, User, ChevronRight, Menu, X, ChevronDown, Share2, Facebook, Twitter, Instagram, MessageSquare, Quote } from "lucide-react";
import { Logo } from "@/components/Logo";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Footer } from "@/components/Footer";
import blogSaoJoao1 from "@/assets/blog-sao-joao-1.png";
import blogSaoJoao2 from "@/assets/blog-sao-joao-2.png";
import blogSaoJoao3 from "@/assets/blog-sao-joao-3.png";
import blogSaoJoao4 from "@/assets/blog-sao-joao-4.png";

const BLOG_POSTS_DATA: Record<string, any> = {
  "1": {
    id: 1,
    title: "São João da Paradise Turismo: Uma Festa Junina Inesquecível!",
    category: "Evento",
    date: "2026/2027",
    author: "Paradise Turismo",
    featuredImage: blogSaoJoao3,
    gallery: [blogSaoJoao1, blogSaoJoao2, blogSaoJoao4],
    content: [
      {
        type: "p",
        text: "Todo ano, a Paradise Turismo promove uma experiência única durante o São João, levando grupos de turistas a vivenciar o melhor das festas juninas nos estados da Paraíba e Pernambuco. Com uma programação cuidadosamente elaborada, alternamos os destinos, garantindo que cada ano seja uma nova aventura repleta de tradições e alegrias."
      },
      {
        type: "p",
        text: "Durante a viagem, mergulhamos na cultura local com forrós pé de serra animados por artistas regionais. As cidades do Brejo Paraibano, como Alagoa Grande, Areia, Bananeiras, Borborema e Campina Grande, recebem nossos turistas com suas festas vibrantes e acolhedoras. Em Pernambuco, Caruaru, Belo Jardim, Pesqueira e Arcoverde nos encantam com suas tradições e celebrações. Nossos passeios incluem visitas a fazendas, cachaçarias e deliciosas refeições em restaurantes típicos, sempre acompanhados de muito forró e animação."
      },
      {
        type: "p",
        text: "As sensações e emoções são intensas! A alegria contagiante das quadrilhas, os cheiros das comidas típicas e as conversas animadas criam um ambiente festivo e acolhedor. Cada risada compartilhada e cada dança no salão fortalecem os laços entre os participantes, fazendo com que todos se sintam parte de uma grande família."
      },
      {
        type: "quote",
        text: "O São João da nossa região não é apenas uma festa; é uma celebração da vida e da união."
      },
      {
        type: "h2",
        text: "Curiosidades e Tradições"
      },
      {
        type: "p",
        text: "Curiosidades não faltam! Muitos turistas ficam surpresos ao descobrir que o São João é uma das festas mais importantes da região, com tradições que remontam a antigas gerações. A gastronomia e as fogueiras acesas são apenas algumas das tradições que encantam a todos. Além disso, cada cidade tem suas peculiaridades, como as famosas comidas de milho e os enfeites coloridos que dão vida às ruas."
      },
      {
        type: "p",
        text: "Os momentos especiais são inesquecíveis: desde as danças em grupo nas festas até as fotos em frente aos atrativos, locais visitados e a animação de todos. Um dos destaques é o passeio na Jardineira do Forró e a grande festa no Forró de Zeza da Pá Virada, que leva os turistas a se divertirem com muita música e dança."
      },
      {
        type: "p",
        text: "Ao final da experiência, o grupo retorna com o coração cheio de alegria e as memórias de um São João autêntico e vibrante. A conexão com a cultura local e a sensação de pertencimento tornam essa viagem uma experiência única e transformadora. O São João da nossa região não é apenas uma festa; é uma celebração da vida e da união, e todos saem com a certeza de que querem repetir a dose no próximo ano!"
      }
    ]
  },
  "2": {
    id: 2,
    title: "Excursão Aérea pela Europa: Uma Aventura Inesquecível!",
    category: "Internacional",
    date: "10 a 23.09.2018",
    author: "Paradise Turismo",
    featuredImage: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=2000&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1543349689-9a4d426bee8e?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?q=80&w=1000&auto=format&fit=crop"
    ],
    content: [
      {
        type: "p",
        text: "No dia 10 de setembro de 2018, um grupo animado da Paradise Turismo deu início a uma jornada mágica pela Europa, com destino a Lisboa, Madri, Paris, Bruxelas e Amsterdam. A empolgação era palpável no aeroporto, onde os sorrisos e a expectativa se misturavam ao som de malas rodando. A aventura prometia ser intensa e cheia de descobertas!"
      },
      {
        type: "p",
        text: "Durante a viagem, cada cidade trouxe uma nova história para contar. Em Lisboa, as colinas e os miradouros encantaram o grupo, que se deliciou com os famosos pastéis de nata. Em Madri, a energia vibrante da cidade foi contagiante, com visitas ao Museu do Prado e ao Parque do Retiro. Paris, a “Cidade Luz”, fez todos se apaixonarem novamente, especialmente durante um passeio romântico pelo Sena e uma visita à Torre Eiffel. Bruxelas surpreendeu com sua arquitetura deslumbrante e o sabor inconfundível do chocolate belga, enquanto Amsterdam cativou com seus canais pitorescos e bicicletas por toda parte."
      },
      {
        type: "p",
        text: "As emoções foram intensas e variadas. O grupo se uniu em risadas e encantamento, compartilhando momentos de êxtase diante das belezas europeias. Cada parada era uma nova oportunidade de criar memórias, e os laços de amizade se fortaleceram ao longo do caminho. A sensação de estar em lugares tão icônicos e diferentes gerou uma mistura de alegria e gratidão."
      },
      {
        type: "quote",
        text: "A Torre Eiffel, inicialmente criticada, se tornou um dos símbolos mais amados do mundo."
      },
      {
        type: "h2",
        text: "Curiosidades e Momentos Especiais"
      },
      {
        type: "p",
        text: "Curiosidades não faltam! Descobrimos que a Torre Eiffel, inicialmente criticada, se tornou um dos símbolos mais amados do mundo. Em Bruxelas, a famosa estátua do Manneken Pis surpreendeu a todos, enquanto em Amsterdam, a história das casas de comerciantes e os museus de arte contemporânea deixaram todos intrigados."
      },
      {
        type: "p",
        text: "Os momentos especiais foram muitos: desde as fotos em grupo em frente a monumentos icônicos até as noites animadas onde todos compartilharam histórias e risadas. Um dos pontos altos foi o cruzeiro pelo Sena em Paris, onde o grupo se maravilhou com as luzes da cidade refletidas nas águas, criando uma atmosfera mágica."
      },
      {
        type: "p",
        text: "Ao final da viagem, o grupo retornou com a certeza de que essa experiência foi muito mais do que uma simples excursão; foi uma verdadeira jornada de autodescoberta e conexão. As memórias criadas, as amizades formadas e as emoções vividas ficarão eternamente guardadas em seus corações. Sem dúvida, uma viagem que será lembrada e recontada por muitos anos!"
      }
    ]
  },
  "3": {
    id: 3,
    title: "Excursão Aérea a Lisboa e Norte de Portugal: Uma Aventura Inesquecível!",
    category: "Internacional",
    date: "13 a 20.04.2019",
    author: "Paradise Turismo",
    featuredImage: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?q=80&w=2000&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1543349689-9a4d426bee8e?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?q=80&w=1000&auto=format&fit=crop"
    ],
    content: [
      {
        type: "p",
        text: "No dia 13 de abril de 2019, o grupo da Paradise Turismo embarcou em uma emocionante excursão aérea rumo a Lisboa, dando início a uma jornada repleta de descobertas e encantos. A expectativa estava no ar, com sorrisos e conversas animadas enquanto a aeronave decolava. O destino? Um circuito por algumas das cidades mais icônicas de Portugal: Fátima, Coimbra, Porto, Braga, Guimarães, Aveiro e Óbidos."
      },
      {
        type: "p",
        text: "Durante a viagem, cada cidade revelou seu charme único. Em Lisboa, as ruas de paralelepípedo e os azulejos coloridos contaram histórias antigas, enquanto a visita ao Santuário de Fátima trouxe momentos de reflexão e espiritualidade. Coimbra encantou com sua rica tradição universitária, e o Porto, com seu famoso vinho e as vistas deslumbrantes do Rio Douro, fez o coração de todos pulsar mais forte. Braga e Guimarães proporcionaram um mergulho na história, enquanto Aveiro, conhecida como a \"Veneza de Portugal\", impressionou com seus canais pitorescos e a gastronomia deliciosa, como os ovos moles. Óbidos, com suas muralhas medievais, fez todos se sentirem parte de um conto de fadas."
      },
      {
        type: "p",
        text: "As emoções foram intensas. Cada novo destino trouxe risadas, surpresas e momentos de pura alegria. A conexão entre os membros do grupo se fortaleceram, criando laços que vão além da viagem. Os olhares admirados diante das belezas naturais e arquitetônicas foram acompanhados de conversas profundas, compartilhando sonhos e experiências de vida."
      },
      {
        type: "quote",
        text: "A noite de fado em Lisboa tocou fundo no coração de todos, fazendo-nos sentir a alma portuguesa."
      },
      {
        type: "h2",
        text: "Curiosidades e Momentos Especiais"
      },
      {
        type: "p",
        text: "Curiosidades não faltam! Descobrimos que as famosas sardinhas assadas de Lisboa são uma tradição nas festas de Santo Antônio e que a Universidade de Coimbra é uma das mais antigas da Europa. Cada cidade tinha suas peculiaridades, como os coloridos barcos moliceiros de Aveiro e o famoso pastel de nata, que todos se deliciaram."
      },
      {
        type: "p",
        text: "Os momentos especiais foram muitos: desde as fotos em grupo em pontos turísticos icônicos até os jantares repletos de risadas e histórias compartilhadas. Um dos destaques foi a noite de fado em Lisboa, onde a música tradicional tocou fundo no coração de todos, fazendo-nos sentir a alma portuguesa."
      },
      {
        type: "p",
        text: "Ao final da viagem, o grupo retornou com a certeza de que essa experiência foi muito mais do que uma simples excursão; foi uma verdadeira imersão na cultura, na história e na hospitalidade portuguesa. As memórias criadas, os laços formados e as emoções vividas ficarão para sempre guardados no coração de cada um. Uma viagem que, sem dúvida, será contada e recontada por muitos anos!"
      }
    ]
  },
  "4": {
    id: 4,
    title: "Excursão Rodoviária: Carnaval no Velho Chico",
    category: "Nacional",
    date: "14 a 17.02.2026",
    author: "Paradise Turismo",
    featuredImage: "https://images.unsplash.com/photo-1506477331477-33d6d8b3dc85?q=80&w=2000&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1506477331477-33d6d8b3dc85?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=1000&auto=format&fit=crop"
    ],
    content: [
      {
        type: "p",
        text: "A nossa aventura começou na manhã ensolarada de 14 de fevereiro, quando o grupo da Paradise Turismo se reuniu, animado e cheio de expectativa. A energia contagiante dos turistas prometia um Carnaval inesquecível. Com sorrisos no rosto e a música no coração, partimos rumo ao Velho Chico."
      },
      {
        type: "p",
        text: "A primeira parada foi em Piranhas, onde nos encantamos com o Tour Cultural pela cidade. As ruas históricas nos contaram histórias de um passado vibrante. À noite, fomos surpreendidos pelo irreverente Show do Forró do Cangaço, que fez todos dançarem e cantarem juntos no coração da cidade. Os dois passeios de Catamaran foram um destaque à parte: navegamos pelas águas tranquilas de Xingó, admirando a beleza das falésias, e em Petrolândia, cruzamos rumo à Ilha de Rarrá, onde a natureza se revelou em sua plenitude."
      },
      {
        type: "p",
        text: "Cada momento da viagem foi repleto de emoções. A alegria de compartilhar risadas, o encantamento com as paisagens e a conexão com a cultura local criaram um clima de união. O brilho nos olhos de cada um ao explorar novas experiências fez a viagem ainda mais especial."
      },
      {
        type: "quote",
        text: "Foi mais que uma excursão; foi uma celebração de amizade, cultura e as belezas do nosso Brasil."
      },
      {
        type: "h2",
        text: "Curiosidades e Descobertas"
      },
      {
        type: "p",
        text: "Descobrimos que Piranhas, além de seu charme, foi cenário de filmes famosos, e que as águas do São Francisco são uma verdadeira fonte de vida. O guia nos falou sobre a história da cidade, as lendas locais, e as histórias do povo ribeirinho que nos deixaram fascinados."
      },
      {
        type: "p",
        text: "Os momentos de descontração foram marcantes! As competições de dança durante o show, as brincadeiras a bordo do Catamaran e as paradas para fotos nas paisagens deslumbrantes uniram ainda mais o grupo. Cada risada compartilhada se transformou em uma memória que levaremos para sempre."
      },
      {
        type: "p",
        text: "Ao final da viagem, no retorno a Recife, passamos pela graciosa Garanhuns, onde nos deliciamos com um chocolate quente na Chocolataria Sete Colinas. O sentimento era de gratidão e alegria por tudo que vivemos juntos. Foi mais que uma excursão; foi uma celebração de amizade, cultura e as belezas do nosso Brasil. O grupo voltou para casa com o coração cheio de histórias e a certeza de que o Carnaval no Velho Chico foi uma experiência inesquecível!"
      }
    ]
  },
  "5": {
    id: 5,
    title: "Excursão Rodoviária ao Vale do Catimbau: Uma Aventura Inesquecível com a Paradise Turismo",
    category: "Aventura",
    date: "28 a 29.09.2024",
    author: "Paradise Turismo",
    featuredImage: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=2000&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1506477331477-33d6d8b3dc85?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=1000&auto=format&fit=crop"
    ],
    content: [
      {
        type: "p",
        text: "Nos dias 28 e 29 de setembro de 2024, um grupo animado de turistas da Paradise Turismo embarcou em uma jornada mágica rumo ao Vale do Catimbau, em Buíque-PE. A viagem começou com um clima de expectativa no ponto de encontro, onde risadas e trocas de histórias já sinalizavam que momentos especiais estavam por vir."
      },
      {
        type: "p",
        text: "Durante a travessia, a emoção tomou conta ao subirmos no icônico caminhão Pau de Arara. O transporte, com seu charme rústico, fez a alegria de todos, proporcionando uma experiência autêntica e divertida. As trilhas do Santuário e do Chapadão revelaram paisagens deslumbrantes, com formações rochosas impressionantes e uma biodiversidade que encantou os olhares curiosos do grupo. Cada passo na trilha era uma descoberta, e a sensação de estar em meio à natureza era revigorante."
      },
      {
        type: "p",
        text: "O centro de Buíque, à noite, foi um capítulo à parte. O Museu da cidade nos transportou para o passado, revelando curiosidades sobre a história local que deixaram todos fascinados. Entre exposições e relatos, o sentimento de pertencimento àquela terra tão rica em cultura e tradição cresceu em cada um de nós."
      },
      {
        type: "quote",
        text: "O Vale do Catimbau não foi apenas um destino; foi um capítulo inesquecível nas histórias de cada um dos participantes."
      },
      {
        type: "p",
        text: "Momentos especiais foram registrados a cada atividade, criando laços que foram além da viagem. O grupo se uniu em uma sintonia incrível, compartilhando experiências que ficarão guardadas na memória."
      },
      {
        type: "p",
        text: "Ao final da excursão, os sorrisos eram evidentes. A sensação de ter explorado um lugar tão belo e autêntico, acompanhado de pessoas tão especiais, fez dessa viagem uma experiência transformadora. O Vale do Catimbau não foi apenas um destino; foi um capítulo inesquecível nas histórias de cada um dos participantes."
      },
      {
        type: "p",
        text: "Essa excursão com a Paradise Turismo reafirmou a beleza do viajar: descobrir novos lugares e criar memórias que aquecem o coração. Que venha a próxima aventura!"
      }
    ]
  },
  "6": {
    id: 6,
    title: "Excursão Aérea ao Chile: Uma Viagem que Encantou!",
    category: "Internacional",
    date: "Janeiro de 2017",
    author: "Paradise Turismo",
    featuredImage: "https://images.unsplash.com/photo-1512100356956-c12872638f59?q=80&w=2000&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1506477331477-33d6d8b3dc85?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=1000&auto=format&fit=crop"
    ],
    content: [
      {
        type: "p",
        text: "Nas férias de janeiro de 2017, a Paradise Turismo proporcionou a um grupo de turistas uma inesquecível excursão aérea ao Chile. A aventura começou com uma animação contagiante no aeroporto, onde todos se reuniram, cheios de expectativa e sorrisos, prontos para explorar as belezas de Santiago e seus arredores."
      },
      {
        type: "p",
        text: "Durante a viagem, o grupo se encantou com o Centro Histórico de Santiago, onde a rica arquitetura e a história da cidade se revelaram em cada esquina. O Mercado Central foi uma experiência sensorial única, com seus aromas e sabores típicos, onde todos puderam degustar deliciosos pratos chilenos. A visita à Casa do Poeta Pablo Neruda trouxe à tona a magia da literatura, permitindo que os turistas conhecessem um pouco mais sobre a vida e a obra desse ícone."
      },
      {
        type: "p",
        text: "Valparaíso e Viña del Mar foram paradas imperdíveis, com suas cores vibrantes e paisagens deslumbrantes. Os turistas se divertiram explorando as ladeiras de Valparaíso e relaxando nas praias de Viña del Mar, enquanto a brisa do mar trazia uma sensação de liberdade e alegria."
      },
      {
        type: "quote",
        text: "A experiência no Chile foi mais do que uma simples viagem; foi uma verdadeira imersão em cultura, gastronomia e momentos inesquecíveis."
      },
      {
        type: "h2",
        text: "Curiosidades e Sabores"
      },
      {
        type: "p",
        text: "As emoções foram palpáveis! Cada descoberta, cada risada e cada conversa entre os participantes criaram laços especiais. O grupo se uniu ainda mais durante uma visita à Vinícola Concha y Toro, onde a degustação de vinhos e a história da vinícola encantaram a todos, despertando a curiosidade sobre a cultura vitivinícola chilena."
      },
      {
        type: "p",
        text: "Um dos momentos mais memoráveis foi o show cultural com jantar no Restaurante Bali Hai. A combinação de boa comida, danças típicas e música ao vivo fez todos se sentirem parte da rica cultura chilena, criando uma noite mágica e cheia de alegria."
      },
      {
        type: "p",
        text: "Ao final dessa jornada, o grupo retornou para casa com corações cheios de gratidão e novas amizades. A experiência no Chile foi mais do que uma simples viagem; foi uma verdadeira imersão em cultura, gastronomia e momentos inesquecíveis. Todos saíram com a certeza de que essa aventura ficará marcada para sempre em suas memórias, e muitos já sonham com a próxima viagem juntos!"
      }
    ]
  },
  "7": {
    id: 7,
    title: "Excursão Rodoviária em Aracaju: Uma Aventura Inesquecível!",
    category: "Nacional",
    date: "18 a 21.04.2025",
    author: "Paradise Turismo",
    featuredImage: "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?q=80&w=2000&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1506477331477-33d6d8b3dc85?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=1000&auto=format&fit=crop"
    ],
    content: [
      {
        type: "p",
        text: "Entre os dias 18 e 21 de abril de 2025, a Paradise Turismo proporcionou uma experiência incrível a um grupo de turistas durante a Semana Santa em Aracaju. A viagem começou com entusiasmo e expectativas, com todos se reunindo para embarcar em um confortável ônibus, repleto de alegria e ansiedade para explorar as belezas sergipanas."
      },
      {
        type: "p",
        text: "Durante a viagem, o grupo explorou os encantos de Aracaju. O passeio de trenzinho pela Orla de Atalaia foi um dos destaques, com a brisa do mar e as paisagens deslumbrantes. O Oceanário encantou a todos, com a diversidade da vida marinha, enquanto o Largo da Gente Sergipana trouxe à tona a rica cultura local. A Feira do Turista foi um verdadeiro desfile de sabores e artesanato, onde todos puderam levar um pedacinho da cidade para casa."
      },
      {
        type: "p",
        text: "As emoções foram intensas! Risos, histórias compartilhadas e a alegria de descobrir novos lugares criaram laços entre os participantes. Momentos de contemplação na Lagoa dos Tambaquis e nas areias da Praia do Saco foram verdadeiramente especiais, permitindo que todos se conectassem com a natureza e entre si."
      },
      {
        type: "quote",
        text: "A experiência em Aracaju foi muito mais do que uma simples excursão; foi uma celebração da vida, da cultura e da amizade."
      },
      {
        type: "h2",
        text: "Curiosidades e Pontos Turísticos"
      },
      {
        type: "p",
        text: "Curiosidades não faltam: a Passarela do Caranguejo, famosa por seus bares e restaurantes, se tornou o ponto de encontro para muitas selfies e risadas. E a Croa do Goré, no Povoado de Mosqueiro, encantou a todos com suas águas calmas e tranquilas, sendo um local perfeito para relaxar e apreciar a beleza do entorno."
      },
      {
        type: "p",
        text: "Os momentos especiais do grupo foram marcados por dinâmicas e brincadeiras, que fortaleceram a amizade entre os participantes. A troca de experiências e a animação em cada passeio tornaram a viagem ainda mais memorável."
      },
      {
        type: "p",
        text: "Ao final dessa jornada, o grupo retornou para casa com os corações cheios de gratidão e alegria. A experiência em Aracaju foi muito mais do que uma simples excursão; foi uma celebração da vida, da cultura e da amizade. Todos saíram com a promessa de que essa viagem ficará para sempre na memória, e, sem dúvida, será apenas a primeira de muitas aventuras juntos!"
      }
    ]
  },
  "8": {
    id: 8,
    title: "Excursão Aérea da Paradise Turismo à Itália – De Milão a Roma",
    category: "Internacional",
    date: "12 a 21 de Abril de 2024",
    author: "Paradise Turismo",
    featuredImage: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=2000&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1543349689-9a4d426bee8e?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?q=80&w=1000&auto=format&fit=crop"
    ],
    content: [
      {
        type: "p",
        text: "Em abril de 2024, um grupo de viajantes teve a oportunidade de explorar as maravilhas da Itália em uma emocionante excursão de 12 dias organizada pela Paradise Turismo. A viagem foi uma verdadeira imersão na rica cultura, arte e gastronomia italiana."
      },
      {
        type: "p",
        text: "A jornada teve início em Milão, onde a energia vibrante da cidade contagiu a todos. Os turistas se encantaram com a majestosa Catedral e se perderam nas boutiques da elegante Galeria Vittorio Emanuele II. A expectativa estava no ar, e cada esquina revelava novos detalhes e histórias."
      },
      {
        type: "p",
        text: "O roteiro foi repleto de experiências inesquecíveis. Em Assis, a tranquilidade do ambiente religioso envolveu o grupo, especialmente na Basílica de São Francisco, onde momentos de reflexão e beleza se tornaram marcantes. Veneza encantou com seus famosos canais, onde os participantes navegaram em gôndolas, cercados por fachadas históricas que pareciam flutuar."
      },
      {
        type: "quote",
        text: "Essa aventura na Itália não foi apenas uma excursão; foi uma verdadeira celebração da vida, da cultura e das conexões que fazemos ao viajar."
      },
      {
        type: "h2",
        text: "Arte, História e Gastronomia"
      },
      {
        type: "p",
        text: "Florença, o berço do Renascimento, trouxe à vida obras-primas na Galeria Uffizi e na deslumbrante Catedral de Santa Maria del Fiore. Em Roma, a grandiosidade do Coliseu e a magnificência do Vaticano deixaram todos em êxtase, enquanto a Fontana di Trevi trouxe a tradição de fazer pedidos. A aventura culminou em Nápoles, onde os sabores autênticos da pizza napolitana encantaram os paladares, e uma visita a Pompeia adicionou mistério à jornada."
      },
      {
        type: "p",
        text: "Os turistas ficaram maravilhados ao descobrir que a Catedral de Milão possui mais de 3.000 estátuas e que a Fontana di Trevi foi projetada para ser vista de trás para frente! Cada cidade trouxe suas próprias peculiaridades, enriquecendo a experiência."
      },
      {
        type: "p",
        text: "Ao final da viagem, o grupo retornou com o coração cheio de alegria e memórias inesquecíveis. Os participantes voltaram para casa com histórias para contar e um desejo ardente de explorar mais."
      }
    ]
  },
  "9": {
    id: 9,
    title: "Excurs\u00e3o A\u00e9rea a Gramado: Um Natal Luz M\u00e1gico",
    category: "Nacional",
    date: "11 a 15 de novembro de 2025",
    author: "Paradise Turismo",
    featuredImage: "https://images.unsplash.com/photo-1517400508447-f8dd518b86db?q=80&w=2000&auto=format&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1506477331477-33d6d8b3dc85?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=1000&auto=format&fit=crop"
    ],
    content: [
      {
        type: "p",
        text: "Embarcamos numa aventura inesquec\u00edvel com a Paradise Turismo, que come\u00e7ou com a ansiedade e a alegria de um grupo animado, pronto para viver a magia do Natal Luz de Gramado. O c\u00e9u azul e a vista deslumbrante da aeronave j\u00e1 nos prepararam para o que estava por vir."
      },
      {
        type: "p",
        text: "Durante nossa estadia de 11 a 15 de novembro de 2025, exploramos as encantadoras cidades de Gramado e Canela. A visita \u00e0 Vin\u00edcola Jolimont nos brindou com degusta\u00e7\u00f5es de vinhos locais, enquanto o passeio de Trem Maria Fuma\u00e7a em Bento Gon\u00e7alves nos transportou para um mundo de paisagens deslumbrantes e hist\u00f3rias envolventes. Nova Petr\u00f3polis tamb\u00e9m nos surpreendeu com seu charme, e o jantar no Restaurante Garfo e Bombacha foi um verdadeiro espet\u00e1culo, com o Show Cultural da Noite Ga\u00facha aquecendo nossos cora\u00e7\u00f5es."
      },
      {
        type: "p",
        text: "As emo\u00e7\u00f5es estavam \u00e0 flor da pele. A cada show do Natal Luz, O Nativitaten e o Grande Desfile, \u00e9ramos envolvidos por uma atmosfera m\u00e1gica, repleta de luzes, m\u00fasica e a alegria contagiante do esp\u00edrito natalino. As risadas, os aplausos e os olhares maravilhados de todos foram momentos que ficar\u00e3o guardados para sempre."
      },
      {
        type: "quote",
        text: "Essa excurs\u00e3o foi mais do que uma viagem; foi uma verdadeira imers\u00e3o na magia do Natal."
      },
      {
        type: "h2",
        text: "Experi\u00eancias e Sabores"
      },
      {
        type: "p",
        text: "Entre os momentos especiais, destacamos as fotos em grupo diante dos atrativos e das decora\u00e7\u00f5es natalinas, al\u00e9m das compras dos deliciosos chocolates nas diversas lojas pelas ruas de Gramado. Tudo isto junto ao sentimento de amizade e companheirismo que cresceu a cada experi\u00eancia compartilhada."
      },
      {
        type: "p",
        text: "Ao final da viagem, todos concordamos: essa excurs\u00e3o foi mais do que uma viagem; foi uma verdadeira imers\u00e3o na magia do Natal. Voltamos para casa com o cora\u00e7\u00e3o aquecido, novas amizades e mem\u00f3rias que nos acompanhar\u00e3o por toda a vida."
      }
    ]
  }
};

const DEFAULT_POST = {
  id: 0,
  title: "Post não encontrado",
  category: "Geral",
  date: "",
  author: "Paradise Turismo",
  featuredImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=2000&auto=format&fit=crop",
  gallery: [],
  content: [{ type: "p", text: "O conteúdo solicitado não está disponível no momento." }]
};

const RECENT_POSTS = [
  { id: 1, title: "São João da Paradise Turismo", date: "2026/2027", image: blogSaoJoao3 },
  { id: 4, title: "Carnaval no Velho Chico", date: "Fev 2026", image: "https://images.unsplash.com/photo-1506477331477-33d6d8b3dc85?q=80&w=200&auto=format&fit=crop" },
  { id: 9, title: "Natal Luz Gramado", date: "Nov 2025", image: "https://images.unsplash.com/photo-1517400508447-f8dd518b86db?q=80&w=200&auto=format&fit=crop" },
];

const BlogPost = () => {
  const { id } = useParams();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const post = id ? (BLOG_POSTS_DATA[id] || DEFAULT_POST) : DEFAULT_POST;

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-white">
      {/* Navbar - Reused */}
      <nav className="relative z-50 flex items-center justify-between px-8 lg:px-12 py-6 max-w-[1600px] mx-auto w-full bg-transparent">
        <Logo />

        <div className="hidden lg:flex items-center gap-8 bg-white/95 backdrop-blur-md border border-border/50 shadow-sm rounded-full px-10 py-4">
          <Link to="/" className="text-foreground/80 hover:text-primary text-sm font-semibold tracking-wider uppercase transition-colors">Início</Link>
          <Link to="/about" className="text-foreground/80 hover:text-primary text-sm font-semibold tracking-wider uppercase transition-colors">Sobre Nós</Link>
          <Link to="/destinos" className="text-foreground/80 hover:text-primary text-sm font-semibold tracking-wider uppercase transition-colors">Destinos</Link>
          <Link to="/blog" className="text-primary text-sm font-bold tracking-wider uppercase flex items-center gap-1">
            Blog <ChevronDown size={14} />
          </Link>
          <Link to="/contato" className="text-foreground/80 hover:text-primary text-sm font-semibold tracking-wider uppercase transition-colors">Contato</Link>
        </div>

        <div className="hidden lg:flex items-center gap-3">
          <Button className="bg-secondary hover:bg-secondary/90 text-white rounded-md px-7 py-6 text-sm font-bold tracking-wider uppercase transition-all">
            Reserve Agora
          </Button>
        </div>

        <button className="lg:hidden text-white p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Header Section */}
      <header className="max-w-[1200px] mx-auto px-6 pt-20 pb-12 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <span className="bg-primary/10 text-primary text-xs font-bold uppercase tracking-[0.2em] px-5 py-2.5 rounded-full border border-primary/20">
            {post.category}
          </span>
          <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight leading-tight max-w-4xl mx-auto">
            {post.title}
          </h1>
          <div className="flex items-center justify-center gap-6 text-muted-foreground font-medium">
            <span className="flex items-center gap-2">
              <User size={18} className="text-primary" /> {post.author}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-border" />
            <span className="flex items-center gap-2">
              <Calendar size={18} className="text-primary" /> {post.date}
            </span>
          </div>
        </motion.div>
      </header>

      {/* Featured Image */}
      <section className="max-w-[1400px] mx-auto px-6 mb-20">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="aspect-[21/9] rounded-[3rem] overflow-hidden shadow-2xl border border-border/50"
        >
          <img src={post.featuredImage} alt={post.title} className="w-full h-full object-cover" />
        </motion.div>
      </section>

      {/* Main Content & Sidebar */}
      <main className="max-w-[1400px] mx-auto px-6 pb-32">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Article Body (Left) */}
          <article className="w-full lg:w-2/3 space-y-10">
            {post.content.map((block: any, idx: number) => {
              if (block.type === "h2") return <h2 key={idx} className="text-3xl font-bold mt-12 mb-6">{block.text}</h2>;
              if (block.type === "h3") return <h3 key={idx} className="text-2xl font-bold mt-8 mb-4">{block.text}</h3>;
              if (block.type === "p") return <p key={idx} className="text-lg text-foreground/70 leading-relaxed mb-6">{block.text}</p>;
              if (block.type === "quote") return (
                <div key={idx} className="relative my-12 p-10 bg-primary/5 border-l-4 border-primary rounded-2xl">
                  <Quote size={40} className="text-primary/20 absolute top-4 right-6" />
                  <p className="text-xl italic font-medium text-primary/80 relative z-10">
                    "{block.text}"
                  </p>
                </div>
              );
              if (block.type === "list") return (
                <div key={idx} className="bg-white p-8 rounded-3xl border border-border shadow-sm space-y-4">
                  <h4 className="text-xl font-bold text-primary">{block.title}</h4>
                  <ul className="space-y-4">
                    {block.items?.map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-3 text-foreground/80">
                        <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
              return null;
            })}

            {/* Gallery */}
            {post.gallery && post.gallery.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-12">
                {post.gallery.map((img: string, i: number) => (
                  <div key={i} className={`overflow-hidden rounded-3xl border border-border ${i === 0 ? 'md:col-span-2' : ''}`}>
                    <img src={img} alt="Gallery item" className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500" />
                  </div>
                ))}
              </div>
            )}

            {/* Article Footer / Share */}
            <div className="pt-12 border-t border-border flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-center gap-4">
                <span className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Compartilhar:</span>
                <div className="flex gap-2">
                  <button className="w-10 h-10 rounded-full bg-white border border-border flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                    <Facebook size={18} />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-white border border-border flex items-center justify-center hover:bg-secondary hover:text-white transition-colors">
                    <Twitter size={18} />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-white border border-border flex items-center justify-center hover:bg-pink-600 hover:text-white transition-colors">
                    <Instagram size={18} />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-white border border-border flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                    <Share2 size={18} />
                  </button>
                </div>
              </div>
              <div className="flex gap-4">
                <Button variant="outline" className="rounded-full border-border bg-white text-foreground hover:bg-muted px-8">
                  Post Anterior
                </Button>
                <Button variant="outline" className="rounded-full border-border bg-white text-foreground hover:bg-muted px-8">
                  Próximo Post
                </Button>
              </div>
            </div>
          </article>

          {/* Sidebar (Right) */}
          <aside className="w-full lg:w-1/3 space-y-12">
            {/* Search */}
            <div className="bg-white p-8 rounded-3xl border border-border shadow-sm">
              <h3 className="text-xl font-bold mb-6">Buscar no Blog</h3>
              <div className="relative">
                <Input placeholder="Pesquisar..." className="bg-muted border-border rounded-full py-6 pl-6 pr-12 text-foreground focus:ring-primary" />
                <button className="absolute right-4 top-1/2 -translate-y-1/2 text-primary">
                  <Search size={20} />
                </button>
              </div>
            </div>

            {/* Recent Posts */}
            <div className="bg-white p-8 rounded-3xl border border-border shadow-sm">
              <h3 className="text-xl font-bold mb-6">Posts Populares</h3>
              <div className="space-y-6">
                {RECENT_POSTS.map((post) => (
                  <Link key={post.id} to={`/blog/${post.id}`} className="flex gap-4 group">
                    <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 border border-border">
                      <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm leading-tight group-hover:text-primary transition-colors mb-2">
                        {post.title}
                      </h4>
                      <p className="text-muted-foreground text-xs flex items-center gap-1.5">
                        <Calendar size={12} className="text-primary" /> {post.date}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Social Media Card */}
            <div className="bg-gradient-to-br from-primary to-primary-dark p-8 rounded-[2rem] text-center space-y-6 text-white">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                <Share2 className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-bold">Siga nossas Redes</h3>
              <p className="text-white/80 text-sm">Acompanhe nossos roteiros em tempo real e fique por dentro de todas as novidades.</p>
              <div className="flex justify-center gap-4">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors">
                  <Instagram size={24} />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors">
                  <Facebook size={24} />
                </a>
                <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors">
                  <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.89-.6-4.13-1.47-.13-.08-.23-.19-.35-.28l-.01 5.38c.01 1.61-.2 3.26-1.01 4.67-1.32 2.37-4.04 3.96-6.77 3.73-3.23-.1-6.1-2.61-6.65-5.8-.62-3.13 1.18-6.63 4.17-7.73.66-.27 1.37-.41 2.08-.43v4.16c-.53.11-1.05.29-1.51.6-.74.52-1.18 1.4-1.22 2.31-.05.9.3 1.84 1.02 2.4.67.55 1.54.76 2.38.63.85-.1 1.67-.62 2.11-1.38.38-.63.51-1.39.49-2.12l.02-12.83z"/></svg>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Related Posts Section */}
      <section className="bg-muted/30 py-24 border-y border-border">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="text-primary font-bold uppercase tracking-widest text-xs">Explore mais</span>
              <h2 className="text-4xl font-bold mt-2">Posts Relacionados</h2>
            </div>
            <Link to="/blog" className="text-primary font-bold hover:underline flex items-center gap-2">
              Ver tudo <ChevronRight size={18} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {RECENT_POSTS.map((post) => (
              <div key={post.id} className="group cursor-pointer">
                <div className="aspect-video rounded-3xl overflow-hidden mb-6 border border-border">
                  <img src={post.image.replace('200', '1000')} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{post.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPost;