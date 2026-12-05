import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import '@/styles/main.scss';
import { PROFILE } from '@/data/profile';
import { SmoothScrollProvider } from '@/components/layout/SmoothScrollProvider';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Preloader } from '@/components/layout/Preloader';
import { CustomCursor } from '@/components/ui/CustomCursor';

const spaceGrotesk = localFont({
  src: [
    { path: '../assets/fonts/space-grotesk-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: '../assets/fonts/space-grotesk-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: '../assets/fonts/space-grotesk-latin-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-display',
  display: 'swap',
});

const inter = localFont({
  src: [
    { path: '../assets/fonts/inter-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../assets/fonts/inter-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: '../assets/fonts/inter-latin-600-normal.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-sans',
  display: 'swap',
});

const ibmPlexMono = localFont({
  src: [
    { path: '../assets/fonts/ibm-plex-mono-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: '../assets/fonts/ibm-plex-mono-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: '../assets/fonts/ibm-plex-mono-latin-600-normal.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-mono',
  display: 'swap',
});

const oxanium = localFont({
  src: [
    { path: '../assets/fonts/oxanium-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: '../assets/fonts/oxanium-latin-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-accent',
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${PROFILE.identity.fullName} | ${PROFILE.identity.primaryRole} & AI Engineer`,
  description: PROFILE.identity.headline,
  keywords: [
    'Mohammad Waleed Ahmad',
    'Waleed Ahmad',
    'Full-Stack Developer',
    'Next.js',
    'React',
    'FastAPI',
    'Generative AI',
    'Agentic AI',
    'Faisalabad',
  ],
};

export const viewport: Viewport = {
  themeColor: '#07090d',
  colorScheme: 'dark',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${ibmPlexMono.variable} ${oxanium.variable}`}
    >
      <body>
        <a href="#main-heading" className="skip-link">
          Skip to main content
        </a>
        <div className="ambient-grid" aria-hidden="true" />
        <SmoothScrollProvider>
          <Preloader />
          <CustomCursor />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
