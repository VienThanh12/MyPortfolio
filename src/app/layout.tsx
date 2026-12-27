import type { Metadata } from 'next';
import '@/styles/global.css';
import '@/styles/main.scss';

import { lato } from './font';
import { PROFILE } from './props';
import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';

// Rebuild static pages daily so the footer's copyright year never goes stale.
export const revalidate = 86400;

const title = `${PROFILE.name} | AI Engineer`;
const description = `${PROFILE.name} is an ${PROFILE.headline}. Based in ${PROFILE.location}.`;

// The preview image comes from opengraph-image.tsx.
export const metadata: Metadata = {
  title: { default: title, template: `%s | ${PROFILE.name}` },
  description,
  openGraph: { type: 'profile' }, // title and description follow each page
};

// Runs before first paint so dark-mode visitors never see a white flash.
const applyTheme = `try {
  const saved = localStorage.getItem('darkMode');
  const dark = saved ? saved === 'enabled' : matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.classList.toggle('dark', dark);
} catch {}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: applyTheme }} />
      </head>
      <body className={`bg-page text-ink ${lato.className}`}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
