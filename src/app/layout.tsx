import type { Metadata } from 'next';
import { Roboto } from 'next/font/google';
import './globals.css';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Providers from '@/components/shared/Provider';
import NextTopLoader from 'nextjs-toploader';

const roboto = Roboto({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Smart Shop',
  description: 'This is e-commerce application',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${roboto.variable}`}>
        <main>
          <NextTopLoader color="#29D" height={4} showSpinner={false} />
          <Providers>{children}</Providers>
        </main>
      </body>
    </html>
  );
}
