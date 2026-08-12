import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Providers from '@/components/Providers';
import { Analytics } from '@vercel/analytics/next';

export const metadata: Metadata = {
  title: 'Radar da IA | PPGCI-USP',
  description:
    'Radar do uso de Inteligência Artificial na Pesquisa Acadêmica - Programa de Pós-Graduação em Ciência da Informação (PPGCI-USP).',
  keywords: [
    'Inteligência Artificial',
    'Ciência da Informação',
    'PPGCI-USP',
    'USP',
    'Pesquisa Científica',
    'Metodologia Acadêmica',
    'ECA-USP',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className="bg-[#F8F9FA] text-[#212529] font-sans antialiased min-h-screen flex flex-col">
        <Providers>
          <Header />
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8">{children}</main>
          <Footer />
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
