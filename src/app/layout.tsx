import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Header, Footer } from '@/components/layout';
import '@/styles/globals.css';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Finanças Teste - Seu Portal de Finanças Pessoais',
  description: 'Aprenda a investir, economizar e multiplicar seu dinheiro com dicas práticas e ferramentas gratuitas. Artigos, calculadoras e muito mais.',
  metadataBase: new URL('https://financas-teste.com.br'),
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Finanças Teste',
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <body className="font-body antialiased">
        <Header />
        <main className="min-h-screen pt-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
