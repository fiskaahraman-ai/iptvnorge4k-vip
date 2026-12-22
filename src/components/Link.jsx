import NextLink from 'next/link';

// next/link uten prefetch i viewport: hero-posteret skal ikke konkurrere med andre forespørsler på mobil.
export default function Link(props) {
  return <NextLink prefetch={false} {...props} />;
}
