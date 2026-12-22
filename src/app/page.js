import HomeView from '@/components/HomeView';
import { pageBy } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';

export const generateMetadata = () => buildMetadata(pageBy['/']);
export default function Home() { return <HomeView page={pageBy['/']} />; }
