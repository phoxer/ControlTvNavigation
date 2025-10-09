import type { Metadata } from 'next';
import NavDataProvider from './Components/NavWrapper';
import { ReactElement } from 'react';

export const metadata: Metadata = {
  title: 'Next.js on GitHub Pages',
  description: 'Deploy your static Next.js site to GitHub Pages.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactElement;
}>) {
  return (
    <html lang="en">
      <body>
          <NavDataProvider>
            {children}
          </NavDataProvider>
        </body>
    </html>
  );
}
