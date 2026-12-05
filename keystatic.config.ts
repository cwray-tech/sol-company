import { config, fields, collection, singleton } from '@keystatic/core';

const linkList = (label: string) =>
  fields.array(
    fields.object({
      label: fields.text({ label: 'Label' }),
      href: fields.text({ label: 'Href' }),
    }),
    { label, itemLabel: (props) => props.fields.label.value || 'Link' },
  );

export default config({
  storage: {
    kind: 'local',
  },
  collections: {
    apps: collection({
      label: 'Apps',
      slugField: 'title',
      path: 'content/apps/*',
      format: { contentField: 'body' },
      entryLayout: 'content',
      schema: {
        title: fields.slug({ name: { label: 'Name' } }),
        summary: fields.text({ label: 'Summary', multiline: true }),
        audience: fields.text({ label: 'Built for (e.g. Farms)' }),
        status: fields.select({
          label: 'Status',
          options: [
            { label: 'Live', value: 'Live' },
            { label: 'Beta', value: 'Beta' },
            { label: 'Coming soon', value: 'Coming soon' },
          ],
          defaultValue: 'Live',
        }),
        order: fields.integer({ label: 'Display order', defaultValue: 99 }),
        website: fields.url({ label: 'Website URL', validation: { isRequired: false } }),
        highlights: fields.array(fields.text({ label: 'Highlight' }), {
          label: 'Highlights',
          itemLabel: (props) => props.value || 'Highlight',
        }),
        cover: fields.image({
          label: 'Cover',
          directory: 'public/images/apps',
          publicPath: '/images/apps/',
        }),
        seo: fields.object({
          title: fields.text({ label: 'SEO title' }),
          description: fields.text({ label: 'SEO description', multiline: true }),
        }),
        body: fields.markdoc({ label: 'Details' }),
      },
    }),
  },
  singletons: {
    site: singleton({
      label: 'Site settings',
      path: 'content/settings/site',
      schema: {
        title: fields.text({ label: 'Site title' }),
        tagline: fields.text({ label: 'Tagline' }),
        defaultSeoTitle: fields.text({ label: 'Default SEO title' }),
        defaultSeoDescription: fields.text({ label: 'Default SEO description', multiline: true }),
        email: fields.text({ label: 'Email' }),
        phone: fields.text({ label: 'Phone' }),
        location: fields.text({ label: 'Location' }),
      },
    }),
    header: singleton({
      label: 'Header',
      path: 'content/settings/header',
      schema: { links: linkList('Nav links') },
    }),
    footer: singleton({
      label: 'Footer',
      path: 'content/settings/footer',
      schema: {
        motto: fields.text({ label: 'Motto' }),
        copyright: fields.text({ label: 'Copyright line' }),
        links: linkList('Footer links'),
      },
    }),
    home: singleton({
      label: 'Home',
      path: 'content/home',
      schema: {
        heroTitle: fields.text({ label: 'Hero title' }),
        heroLead: fields.text({ label: 'Hero lead', multiline: true }),
        primaryCtaLabel: fields.text({ label: 'Primary CTA label' }),
        primaryCtaHref: fields.text({ label: 'Primary CTA href' }),
        secondaryCtaLabel: fields.text({ label: 'Secondary CTA label' }),
        secondaryCtaHref: fields.text({ label: 'Secondary CTA href' }),
        appsHeading: fields.text({ label: 'Apps heading' }),
        appsLead: fields.text({ label: 'Apps lead', multiline: true }),
        valuesHeading: fields.text({ label: 'Values heading' }),
        values: fields.array(
          fields.object({
            title: fields.text({ label: 'Title' }),
            body: fields.text({ label: 'Body', multiline: true }),
          }),
          { label: 'Values', itemLabel: (props) => props.fields.title.value || 'Value' },
        ),
        ctaHeading: fields.text({ label: 'Closing CTA heading' }),
        ctaBody: fields.text({ label: 'Closing CTA body', multiline: true }),
        ctaLabel: fields.text({ label: 'Closing CTA label' }),
        ctaHref: fields.text({ label: 'Closing CTA href' }),
      },
    }),
    about: singleton({
      label: 'About',
      path: 'content/about',
      format: { contentField: 'body' },
      schema: {
        intro: fields.text({ label: 'Intro', multiline: true }),
        mission: fields.text({ label: 'Mission', multiline: true }),
        principlesHeading: fields.text({ label: 'Principles heading' }),
        principles: fields.array(
          fields.object({
            label: fields.text({ label: 'Label' }),
            body: fields.text({ label: 'Body', multiline: true }),
          }),
          { label: 'Principles', itemLabel: (props) => props.fields.label.value || 'Principle' },
        ),
        body: fields.markdoc({ label: 'About body' }),
      },
    }),
    contact: singleton({
      label: 'Contact',
      path: 'content/contact',
      schema: {
        heading: fields.text({ label: 'Heading' }),
        blurb: fields.text({ label: 'Blurb', multiline: true }),
        email: fields.text({ label: 'Email' }),
        formEnabled: fields.checkbox({ label: 'Enable Netlify form', defaultValue: true }),
      },
    }),
  },
});
