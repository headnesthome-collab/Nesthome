interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  keywords?: string;
  ogImage?: string;
}

export function SEO({ title, description, canonical, keywords, ogImage }: SEOProps) {
  const siteTitle = "Nesthome – Trusted Home Construction Experts in Indore";
  const fullTitle = title === "Home" ? siteTitle : `${title} | Nesthome`;
  const defaultOgImage = "https://yourdomain.com/og-image.png";

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="robots" content="index, follow" />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage || defaultOgImage} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <link rel="canonical" href={canonical || "https://yourdomain.com/"} />
    </>
  );
}
