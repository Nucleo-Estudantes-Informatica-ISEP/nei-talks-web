import type { Metadata } from 'next';
import { Space_Grotesk } from 'next/font/google';
import './globals.css';
import { LangProvider } from '@/lib/i18n';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

const space = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-space',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'NEI Talks 2026',
  description:
    'Conferência de tecnologia organizada pelo NEI-ISEP. 3 dias de talks, workshops e networking em Porto, Portugal.',
  openGraph: {
    title: 'NEI Talks 2026',
    description: '10–12 de Junho, 2026 · ISEP, Porto',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt" className={space.variable}>
      <body className="min-h-screen flex flex-col">
        <LangProvider>
          <Nav />
          <main className="flex-1 pt-16">{children}</main>
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}
