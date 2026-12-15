// Génération des données structurées Schema.org (JSON-LD).
// Pilotée par le front matter de chaque page :  schema: [business, localBusiness, service, article]
// Le fil d'Ariane (BreadcrumbList) est ajouté automatiquement sauf sur l'accueil et la 404.

const abs = (site, p = '/') => new URL(p, site.url).href;

// Adresse postale sans la rue tant que celle-ci est vide ou « À définir » (ne jamais publier un faux texte à Google).
const postalAddress = (site) => {
  const { streetAddress, ...rest } = site.address;
  const real = streetAddress && !/à définir/i.test(streetAddress);
  return { '@type': 'PostalAddress', ...(real ? { streetAddress } : {}), ...rest };
};

function business(site, local, pricingVisible) {
  return {
    '@context': 'https://schema.org',
    '@type': local ? ['LocalBusiness', 'HealthAndBeautyBusiness'] : 'HealthAndBeautyBusiness',
    name: site.name,
    url: site.url,
    ...(site.phone ? { telephone: site.phone } : {}),
    email: site.email,
    description: site.businessDescription,
    image: abs(site, '/assets/img/photo-profil.webp'),
    logo: abs(site, '/assets/img/icon-512.png'),
    ...(pricingVisible ? { priceRange: site.priceRange } : {}),
    openingHours: site.openingHours,
    areaServed: { '@type': 'Place', name: site.areaServed },
    address: postalAddress(site),
    geo: { '@type': 'GeoCoordinates', ...site.geo },
    ...(site.sameAs?.length ? { sameAs: site.sameAs } : {}),
  };
}

function breadcrumbs(site, ctx, page) {
  const items = [{ '@type': 'ListItem', position: 1, name: 'Accueil', item: abs(site) }];
  if (page.url.startsWith('/blog/') && page.url !== '/blog/') {
    items.push({ '@type': 'ListItem', position: 2, name: 'Blog', item: abs(site, '/blog/') });
    items.push({ '@type': 'ListItem', position: 3, name: ctx.title, item: abs(site, page.url) });
  } else {
    const link = site.nav.find((l) => l.href === page.url);
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: link?.label ?? ctx.breadcrumb ?? ctx.title,
      item: abs(site, page.url),
    });
  }
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items };
}

function service(site, pricing) {
  const offers = [];
  if (pricing.showPrices) {
    offers.push({
      '@type': 'Offer',
      price: pricing.sessionPrice,
      priceCurrency: 'EUR',
      description: "Séance d'1 heure à domicile ou en visio",
    });
    if (pricing.showPackage) {
      offers.push({
        '@type': 'Offer',
        price: pricing.package.price,
        priceCurrency: 'EUR',
        description: `${pricing.package.name} — ${pricing.package.sessions} séances d'1 heure`,
      });
    }
  }
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: "Séance d'hypnose et de gestion du stress",
    provider: { '@type': 'LocalBusiness', name: site.name, address: postalAddress(site) },
    areaServed: { '@type': 'Place', name: site.areaServed },
    ...(offers.length ? { offers } : {}),
  };
}

function article(site, ctx, page) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: ctx.title,
    description: ctx.description,
    datePublished: new Date(page.date).toISOString(),
    dateModified: new Date(ctx.updated || page.date).toISOString(),
    inLanguage: 'fr-FR',
    mainEntityOfPage: abs(site, page.url),
    ...(ctx.image ? { image: abs(site, ctx.image) } : {}),
    author: { '@type': 'Person', name: site.author },
    publisher: { '@type': 'Organization', name: site.name, logo: { '@type': 'ImageObject', url: abs(site, '/assets/img/icon-512.png') } },
  };
}

export function buildJsonLd(ctx, page) {
  const { site, pricing } = ctx;
  const wanted = [].concat(ctx.schema || []);
  const blocks = [];
  if (wanted.includes('localBusiness')) blocks.push(business(site, true, pricing.showPrices));
  if (wanted.includes('business')) blocks.push(business(site, false, pricing.showPrices));
  if (wanted.includes('service')) blocks.push(service(site, pricing));
  if (wanted.includes('article')) blocks.push(article(site, ctx, page));
  if (page.url !== '/' && !ctx.noBreadcrumb) blocks.push(breadcrumbs(site, ctx, page));
  return blocks
    .map((b) => `<script type="application/ld+json">${JSON.stringify(b).replace(/</g, '\\u003c')}</script>`)
    .join('\n');
}
