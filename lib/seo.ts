export const site = {
  name: "Bagui",
  url: "https://bagui.dev",
  description:
    "Agência focada em processo: SEO, Tráfego, Automações e Dev Web.",
};

export const defaultOpenGraph = {
  title: site.name,
  description: site.description,
  url: site.url,
  siteName: site.name,
  images: [{ url: "/og.jpg", width: 1200, height: 630 }],
  locale: "pt_BR",
  type: "website",
};
