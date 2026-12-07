import type { Metadata, Viewport } from 'next';
import '@fontsource/ibm-plex-sans-arabic/400.css';
import '@fontsource/ibm-plex-sans-arabic/500.css';
import '@fontsource/ibm-plex-sans-arabic/600.css';
import '@fontsource/ibm-plex-sans-arabic/700.css';
import '@fontsource/ibm-plex-mono/400.css';
import './globals.css';
import { PrefsProvider } from '@/lib/prefs';
import { Shell } from '@/components/Shell';

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
// Absolute origin for link previews (Open Graph). Set SITE_ORIGIN when hosting elsewhere.
const origin = process.env.SITE_ORIGIN || 'https://pythonistaabbey.github.io';
const shareText =
  'Free preparedness companion in Arabic and English: hazard guides, a family emergency plan, a fake-alert checker and a fictional drill. Independent prototype, not an official service.';

export const metadata: Metadata = {
  metadataBase: new URL(origin + base + '/'),
  title: { default: 'Saudi Shield · Be ready before the alert', template: '%s · Saudi Shield' },
  description:
    'Independent, free preparedness companion for everyone in Saudi Arabia: hazard guides, a family emergency plan, a fake-alert checker and fictional drills, in Arabic and English. Not an official service.',
  manifest: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/manifest.webmanifest`,
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/icon.svg` },
  openGraph: {
    type: 'website',
    siteName: 'Saudi Shield',
    title: 'Saudi Shield · Be ready before the alert',
    description: shareText,
    locale: 'en_US',
    alternateLocale: ['ar_SA'],
    images: [{ url: 'og.png', width: 1200, height: 630, alt: 'Saudi Shield: Be ready before the alert. Stay calm after it.' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Saudi Shield · Be ready before the alert',
    description: shareText,
    images: ['og.png'],
  },
};

export const viewport: Viewport = { themeColor: '#0e5e43', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body>
        <PrefsProvider>
          <Shell>{children}</Shell>
        </PrefsProvider>
      </body>
    </html>
  );
}
