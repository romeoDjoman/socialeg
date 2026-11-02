import '@/styles/globals.css';
import { AppProviders } from '@/components/AppProviders';

export const metadata = {
  title: 'Mobbin — UI & UX design inspiration for mobile & web apps',
  description: 'The world\'s largest mobile and web design library. Explore 600,000+ real-world app screens, UI elements, and user flows.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}

