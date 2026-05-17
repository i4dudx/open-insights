# Plano de SEO - Paradise Turismo

Este plano detalha as etapas para otimizar o site da Paradise Turismo, focando em visibilidade orgânica, autoridade de marca e conversão.

## 1. SEO Técnico
Otimizações na infraestrutura do site para facilitar a indexação pelos motores de busca.

- **Meta Tags Dinâmicas**: Implementar `react-helmet-async` para gerenciar títulos e descrições únicas para cada página (Home, Destinos, Blog).
- **Index.html**: Atualizar as tags base (Title, Description, Favicon, Open Graph).
- **Sitemap & Robots.txt**: Gerar arquivos para orientar o Google sobre quais páginas indexar.
- **Performance**: Otimizar o carregamento de imagens (lazy loading) e scripts.
- **Semântica HTML**: Garantir o uso correto de tags `<h1>` a `<h6>` e elementos semânticos (`<main>`, `<article>`, `<footer>`).

## 2. SEO On-Page (Conteúdo)
Foco em palavras-chave estratégicas identificadas para o setor de turismo.

- **Palavras-chave Alvo**:
  - `viagem foz do iguaçu` (Volume: 1.900/mês)
  - `maragogi o que fazer` (Volume: 480/mês)
  - `roteiro serra da capivara` (Nicho, alta intenção)
  - `pacotes de viagem nordeste`
- **Otimização de Imagens**: Adicionar textos alternativos (Alt Text) descritivos em todas as fotos de destinos.
- **Dados Estruturados (JSON-LD)**: Implementar schema de `TravelAgency` e `Product` para que os roteiros apareçam com destaque nos resultados de busca.

## 3. SEO Local & Conversão
Fortalecer a presença da agência para buscas regionais.

- **Footer Otimizado**: Incluir endereço completo, CNPJ e link direto para WhatsApp com rastreamento de origem.
- **LocalBusiness Schema**: Facilitar a exibição no Google Maps e Knowledge Panel.

## 4. Estratégia de Conteúdo (Blog)
Manter o site atualizado e atrair tráfego de topo de funil.

- **Posts de Destino**: Criar guias "O que levar para X" ou "Melhor época para visitar Y".
- **Internal Linking**: Vincular posts do blog diretamente aos roteiros de viagem correspondentes.

---

## Detalhes Técnicos (Para Implementação)

### Dependências Necessárias
- `react-helmet-async`: Para gestão de cabeçalhos SEO no React.
- Gerador de Sitemap (via script de build).

### Estrutura de Títulos Sugerida
- **Home**: Paradise Turismo | Experiências de Viagem Memoráveis desde 1993
- **Destinos**: [Nome do Destino] | Roteiros e Pacotes de Viagem | Paradise Turismo
- **Blog**: Dicas de Viagem e Destinos Incríveis | Blog Paradise Turismo
