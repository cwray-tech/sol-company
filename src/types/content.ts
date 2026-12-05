export type AppStatus = 'Live' | 'Beta' | 'Coming soon';

export type AppEntry = {
  slug: string;
  title: string;
  summary: string;
  audience: string;
  status: AppStatus;
  order: number;
  website: string | null;
  highlights: readonly string[];
  cover: string | null;
  seo: { title: string; description: string };
  body: string;
};

export type NavLink = { label: string; href: string };

export type SiteSettings = {
  title: string;
  tagline: string;
  defaultSeoTitle: string;
  defaultSeoDescription: string;
  email: string;
  phone: string;
  location: string;
};

export type FooterContent = { motto: string; copyright: string; links: NavLink[] };

export type HomeContent = {
  heroTitle: string;
  heroLead: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  appsHeading: string;
  appsLead: string;
  valuesHeading: string;
  values: readonly { title: string; body: string }[];
  ctaHeading: string;
  ctaBody: string;
  ctaLabel: string;
  ctaHref: string;
};

export type AboutContent = {
  intro: string;
  mission: string;
  principlesHeading: string;
  principles: readonly { label: string; body: string }[];
  body: string;
};

export type ContactContent = {
  heading: string;
  blurb: string;
  email: string;
  formEnabled: boolean;
};
