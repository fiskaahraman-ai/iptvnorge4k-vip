import { notFound } from 'next/navigation';
import PageView from '@/components/PageView';
import { allPages, pageBy } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => allPages.filter((p) => p.path !== '/').map((p) => ({ slug: p.path.replace(/^\/|\/$/g, '').split('/') }));

const find = async (params) => pageBy[`/${(await params).slug.join('/')}/`];

export async function generateMetadata({ params }) {
  const page = await find(params);
  return page ? buildMetadata(page) : {};
}

export default async function Page({ params }) {
  const page = await find(params);
  if (!page) notFound();
  return <PageView page={page} />;
}
