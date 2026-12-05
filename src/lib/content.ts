import { createReader } from '@keystatic/core/reader';
import keystaticConfig from '../../keystatic.config';
import { renderMarkdocHtml } from './render-markdoc';
import type {
  AboutContent,
  AppEntry,
  ContactContent,
  FooterContent,
  HomeContent,
  NavLink,
  SiteSettings,
} from '../types/content';

const reader = createReader(process.cwd(), keystaticConfig);

function asString(value: unknown, fallback = ''): string {
  return typeof value === 'string' && value !== '' ? value : fallback;
}

function mapLinks(links: readonly { label: string; href: string }[] | undefined): NavLink[] {
  return (links ?? []).map((link) => ({
    label: asString(link.label),
    href: asString(link.href, '/'),
  }));
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const site = await reader.singletons.site.read();
  return {
    title: asString(site?.title, 'Sol Company'),
    tagline: asString(site?.tagline),
    defaultSeoTitle: asString(site?.defaultSeoTitle, 'Sol Company'),
    defaultSeoDescription: asString(site?.defaultSeoDescription),
    email: asString(site?.email, 'contact@sol.company'),
    phone: asString(site?.phone),
    location: asString(site?.location),
  };
}

export async function getHeaderLinks(): Promise<NavLink[]> {
  const header = await reader.singletons.header.read();
  return mapLinks(header?.links);
}

export async function getFooter(): Promise<FooterContent> {
  const footer = await reader.singletons.footer.read();
  return {
    motto: asString(footer?.motto),
    copyright: asString(footer?.copyright),
    links: mapLinks(footer?.links),
  };
}

export async function getHome(): Promise<HomeContent> {
  const home = await reader.singletons.home.read();
  return {
    heroTitle: asString(home?.heroTitle, 'Sol Company'),
    heroLead: asString(home?.heroLead),
    primaryCtaLabel: asString(home?.primaryCtaLabel, 'See our apps'),
    primaryCtaHref: asString(home?.primaryCtaHref, '/apps'),
    secondaryCtaLabel: asString(home?.secondaryCtaLabel, 'Contact us'),
    secondaryCtaHref: asString(home?.secondaryCtaHref, '/contact'),
    appsHeading: asString(home?.appsHeading, 'Our apps'),
    appsLead: asString(home?.appsLead),
    valuesHeading: asString(home?.valuesHeading, 'What we promise'),
    values: (home?.values ?? []).map((item) => ({
      title: asString(item.title),
      body: asString(item.body),
    })),
    ctaHeading: asString(home?.ctaHeading),
    ctaBody: asString(home?.ctaBody),
    ctaLabel: asString(home?.ctaLabel, 'Contact'),
    ctaHref: asString(home?.ctaHref, '/contact'),
  };
}

export async function getAbout(): Promise<AboutContent> {
  const about = await reader.singletons.about.read();
  const body = about ? await about.body() : null;
  return {
    intro: asString(about?.intro),
    mission: asString(about?.mission),
    principlesHeading: asString(about?.principlesHeading, 'How we work'),
    principles: (about?.principles ?? []).map((item) => ({
      label: asString(item.label),
      body: asString(item.body),
    })),
    body: renderMarkdocHtml(body),
  };
}

export async function getContact(): Promise<ContactContent> {
  const contact = await reader.singletons.contact.read();
  return {
    heading: asString(contact?.heading, 'Contact'),
    blurb: asString(contact?.blurb),
    email: asString(contact?.email, 'contact@sol.company'),
    formEnabled: Boolean(contact?.formEnabled ?? true),
  };
}

async function mapApp(slug: string): Promise<AppEntry | null> {
  const app = await reader.collections.apps.read(slug);
  if (!app) return null;
  const body = await app.body();
  return {
    slug,
    title: asString(app.title, slug),
    summary: asString(app.summary),
    audience: asString(app.audience),
    status: app.status,
    order: app.order ?? 99,
    website: app.website ?? null,
    highlights: app.highlights ?? [],
    cover: app.cover,
    seo: {
      title: asString(app.seo?.title, app.title),
      description: asString(app.seo?.description, app.summary),
    },
    body: renderMarkdocHtml(body),
  };
}

export async function getAllApps(): Promise<AppEntry[]> {
  const slugs = await reader.collections.apps.list();
  const apps = await Promise.all(slugs.map((slug) => mapApp(slug)));
  return apps
    .filter((app): app is AppEntry => app !== null)
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}

export async function getApp(slug: string): Promise<AppEntry | null> {
  return mapApp(slug);
}
