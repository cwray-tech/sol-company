import type { APIRoute } from 'astro';
import { getOgTitles, renderOgImage } from '../../lib/og';

export const prerender = true;

export async function getStaticPaths() {
  const titles = await getOgTitles();
  return [...titles].map(([slug, title]) => ({ params: { slug }, props: { title } }));
}

export const GET: APIRoute = async ({ props }) =>
  new Response(await renderOgImage(props.title), { headers: { 'Content-Type': 'image/png' } });
