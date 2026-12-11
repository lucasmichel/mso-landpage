import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Páginas públicas MSO',
  description: 'Serviço público de apresentação do ecossistema Meu Sistema Online.',
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
