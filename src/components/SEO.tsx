import { Helmet } from "react-helmet-async";

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  ogType?: string;
  ogImage?: string;
  twitterHandle?: string;
}

export const SEO = ({
  title,
  description,
  canonical,
  ogType = "website",
  ogImage,
  twitterHandle = "@ParadiseTurismo",
}: SEOProps) => {
  const siteName = "Paradise Turismo";
  const fullTitle = title ? `${title} | ${siteName}` : `${siteName} | Experiências de Viagem Memoráveis`;
  const defaultDescription = "A Paradise Turismo conecta você às melhores experiências de viagem no Nordeste e no mundo. Roteiros exclusivos e seguros.";

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="description" content={description || defaultDescription} />
      {canonical && <link rel="canonical" href={canonical} />}

      {/* Open Graph */}
      <meta property="og:site_name" content={siteName} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description || defaultDescription} />
      <meta property="og:type" content={ogType} />
      {ogImage && <meta property="og:image" content={ogImage} />}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description || defaultDescription} />
      <meta name="twitter:site" content={twitterHandle} />
      {ogImage && <meta name="twitter:image" content={ogImage} />}
    </Helmet>
  );
};