import type { Metadata } from 'next';
import { Chakra_Petch, IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google';
import SiteFooter from '@/components/shell/SiteFooter';
import SiteHeader from '@/components/shell/SiteHeader';
import './globals.css';

const chakra = Chakra_Petch({ variable: '--font-chakra', subsets: ['latin'], weight: ['600'] });
const plex = IBM_Plex_Sans({ variable: '--font-plex', subsets: ['latin'], weight: ['400', '500'] });
const plexMono = IBM_Plex_Mono({ variable: '--font-plex-mono', subsets: ['latin'], weight: ['500'] });

export const metadata: Metadata = {
  title: { default: 'Subtleweigh Electric | The power of integration', template: '%s | Subtleweigh Electric' },
  description: 'Power distribution, precision weighing and process automation, from engineering to commissioning. Kolkata, since 2003.',
  icons: { icon: '/sw/favicon.svg' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${chakra.variable} ${plex.variable} ${plexMono.variable} antialiased`}>
      <body>
        <a href="#main" className="btn btn--primary" style={{ position: 'absolute', left: 12, top: -80, zIndex: 60 }}>
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
