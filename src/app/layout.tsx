import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://brittanychiang.com";
const description =
  "Abderrazzak Elkhatabi is a software engineer who builds accessible, inclusive products and digital experiences for the web.";

const fontPreloads = [
  "730e8169368baf37-s.p.woff2",
  "f1f0c35b32161446-s.p.woff2",
  "d593a8df799d4ab1-s.p.woff2",
  "dc792b508e6f91c7-s.p.woff2",
  "84d3493a9fd22f1c-s.p.woff2",
  "fcb100c7607696fd-s.p.woff2",
  "d90f295d0c348006-s.p.woff2",
  "579e0f95cacfae57-s.p.woff2",
  "828a494e04a45cbd-s.p.woff2",
];

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Abderrazzak Elkhatabi",
    template: "%s | Abderrazzak Elkhatabi",
  },
  description,
  applicationName: "Abderrazzak Elkhatabi",
  openGraph: {
    locale: "en_US",
    siteName: "Abderrazzak Elkhatabi",
    type: "website",
    title: "Abderrazzak Elkhatabi",
    description,
    url: `${siteUrl}/`,
    images: [{ url: `${siteUrl}/og.png` }],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@bchiang7",
    site: "@bchiang7",
    title: "Abderrazzak Elkhatabi",
    description,
    images: [`${siteUrl}/og.png`],
  },
  icons: {
    icon: [
      {
        url: "/favicon/android-chrome-512x512.png",
        sizes: "512x192",
        type: "image/png",
      },
      {
        url: "/favicon/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/favicon/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/favicon/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
    ],
    apple: "/favicon/apple-touch-icon.png",
  },
  manifest: "/favicon/site.webmanifest",
  other: {
    image: `${siteUrl}/og.png`,
    "msapplication-TileColor": "#0f172a",
    "google-site-verification": "DCl7VAf9tcz6eD9gb67NfkNnJ1PKRNcg8qQiwpbx9Lk",
  },
};

export const viewport: Viewport = {
  themeColor: "#0f172a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {fontPreloads.map((font) => (
          <link
            key={font}
            rel="preload"
            href={`/fonts/${font}`}
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
        ))}
      </head>
      <body className="bg-slate-900 leading-relaxed text-slate-400 antialiased selection:bg-teal-300 selection:text-teal-900">
        {children}
      </body>
    </html>
  );
}

