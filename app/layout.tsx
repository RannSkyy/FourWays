import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Caveat, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const caveatScript = Caveat({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-script',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'FourWays — Urban Electric Mobility',
  description:
    'Real urban life, reduced to four ways. Configure electric commuter bikes, locate certified service hubs, and book your test ride.',
  openGraph: {
    title: 'FourWays — Urban Electric Mobility',
    description:
      'Real urban life, reduced to four ways. Configure electric commuter bikes, locate certified service hubs, and book your test ride.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FourWays — Urban Electric Mobility',
    description:
      'Real urban life, reduced to four ways. Configure electric commuter bikes, locate certified service hubs, and book your test ride.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${caveatScript.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#EAEAE8] text-[#141416] font-sans antialiased selection:bg-[#E61E50] selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}
