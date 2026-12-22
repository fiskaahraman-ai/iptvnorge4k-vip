import { Archivo, Hanken_Grotesk } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { site } from '@/config/site';
import './globals.css';

// Variable fonts: ingen vektliste. Archivo bruker bredde-aksen til den smale overskriften.
const head = Archivo({ subsets: ['latin'], axes: ['wdth'], display: 'swap', variable: '--font-head' });
const body = Hanken_Grotesk({ subsets: ['latin'], display: 'swap', preload: false, variable: '--font-body' });

export const metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  formatDetection: { telephone: false },
};

export const viewport = { themeColor: '#0B1020' };

export default function RootLayout({ children }) {
  return (
    <html lang="nb-NO" className={`${head.variable} ${body.variable}`}>
      <body>
        <a className="nq-skip" href="#main">Hopp til innholdet</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
