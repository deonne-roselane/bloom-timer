import './globals.css';

function siteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return new URL(process.env.NEXT_PUBLIC_SITE_URL);
  }
  if (process.env.VERCEL_URL) {
    return new URL(`https://${process.env.VERCEL_URL}`);
  }
  return new URL('http://localhost:3000');
}

export const metadata = {
  metadataBase: siteUrl(),
  title: 'Bloom Timer',
  description:
    'Every focus session blooms a flower. Stick with it, and a beautiful bouquet comes together bloom by bloom.',
  icons: {
    icon: '/bouquet/bt_favicon.png',
  },
  openGraph: {
    title: 'Bloom Timer',
    description:
      'Every focus session blooms a flower. Stick with it, and a beautiful bouquet comes together bloom by bloom.',
    images: [
      {
        url: '/bouquet/bt_share.png?v=2',
        width: 1200,
        height: 630,
        alt: 'Bloom Timer — a focus timer that blooms a flower with every session',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bloom Timer',
    description:
      'Every focus session blooms a flower. Stick with it, and a beautiful bouquet comes together bloom by bloom.',
    images: ['/bouquet/bt_share.png?v=2'],
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

const themeInitScript = `(function(){try{var p=localStorage.getItem('bloom.theme'),t;if(p==='light'||p==='dark')t=p;else t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.setAttribute('data-theme',t)}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500;9..144,600&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <link rel="preload" href="/peony-bloom.mov" as="fetch" />
        <link rel="preload" href="/peony-bloom.webm" as="fetch" />
      </head>
      <body>
        <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
          <defs>
            <filter id="rough">
              <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" />
              <feDisplacementMap in="SourceGraphic" scale="0.9" />
            </filter>
            <filter id="rough2">
              <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="2" seed="7" />
              <feDisplacementMap in="SourceGraphic" scale="1.6" />
            </filter>
          </defs>
        </svg>
        {children}
      </body>
    </html>
  );
}
