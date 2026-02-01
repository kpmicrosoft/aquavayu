import './globals.css';
import { ReactNode } from 'react';
import Providers from '../components/Providers';
import Header from '../components/Header';

export const metadata = {
  title: 'Aquavayu',
  description: 'Aquavayu website built with Next.js and Mantine',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Header />
          {children}
        </Providers>
      </body>
    </html>
  );
}
