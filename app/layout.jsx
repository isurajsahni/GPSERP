import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://erp.gpsfdk.com';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'GPSFDK ERP',
    template: '%s · GPSFDK ERP',
  },
  description: 'Enterprise Resource Planning for GPSFDK.com',
  applicationName: 'GPSFDK ERP',
  icons: { icon: '/favicon.ico' },
  // Demo deployment with mock data — keep it out of search engines.
  robots: { index: false, follow: false },
  openGraph: {
    type: 'website',
    title: 'GPSFDK ERP',
    description: 'Enterprise Resource Planning for GPSFDK.com',
    siteName: 'GPSFDK ERP',
    url: siteUrl,
  },
};

export const viewport = {
  themeColor: '#1e3a8a',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
