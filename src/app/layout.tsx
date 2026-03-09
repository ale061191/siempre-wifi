import type { Metadata, Viewport } from 'next';
import '../index.css';
import '../App.css';
import RootLayoutClient from './RootLayoutClient';

export const metadata: Metadata = {
  title: 'Siempre WiFi — eSIM para viajeros internacionales',
  description: 'Conectividad ilimitada en más de 150 países. Activa tu eSIM en minutos y viaja siempre conectado.',
  manifest: '/manifest.json',
};

export const viewport: Viewport = {
  themeColor: '#F78700',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <RootLayoutClient>{children}</RootLayoutClient>
      </body>
    </html>
  );
}
