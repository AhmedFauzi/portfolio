import type { Metadata } from 'next';
import { Roboto, Roboto_Mono } from 'next/font/google';
import { Nav } from '@/components/nav';
import { Footer } from '@/components/footer';
import { publicPath } from '@/lib/public-path';
import './globals.css';

const roboto = Roboto({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-roboto',
});

const robotoMono = Roboto_Mono({
  weight: ['400', '500'],
  subsets: ['latin'],
  variable: '--font-roboto-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://ahmedb.dev'),
  title: 'Ahmed Bahobeshi | Fullstack Web Developer Portfolio',
  description:
    'Stockholm-based fullstack developer specializing in Next.js, React, and modern web technologies. Building high-performance web applications with clean code.',
  openGraph: {
    title: 'Ahmed Bahobeshi | Fullstack Web Developer Portfolio',
    description:
      'Stockholm-based fullstack developer specializing in Next.js, React, and modern web technologies.',
    url: 'https://ahmedb.dev',
    siteName: 'Ahmed Bahobeshi Portfolio',
    type: 'website',
    images: [
      {
        url: publicPath('/assets/aesth2.jpg'),
        width: 1200,
        height: 630,
        alt: 'Ahmed Bahobeshi Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ahmed Bahobeshi | Fullstack Web Developer Portfolio',
    description:
      'Stockholm-based fullstack developer specializing in Next.js, React, and modern web technologies.',
    images: [publicPath('/assets/aesth2.jpg')],
  },
  icons: {
    icon: [
      { url: publicPath('/icon.svg'), type: 'image/svg+xml' },
      { url: publicPath('/favicon.ico'), sizes: 'any' },
    ],
    shortcut: publicPath('/favicon.ico'),
    apple: publicPath('/icon.svg'),
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${roboto.variable} ${robotoMono.variable} scroll-smooth`}>
      <body className="font-sans antialiased bg-[#F5F5F5] text-[#343434] overflow-x-hidden">
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
