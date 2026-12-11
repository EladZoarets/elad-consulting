import type { Metadata } from "next";
import { Frank_Ruhl_Libre, IBM_Plex_Mono, IBM_Plex_Sans_Hebrew } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { getDict } from "@/lib/content";
import { isLocale, locales, type Locale } from "@/lib/i18n";

const display = Frank_Ruhl_Libre({
  subsets: ["hebrew", "latin"],
  variable: "--font-display",
  display: "swap",
});

const sans = IBM_Plex_Sans_Hebrew({
  subsets: ["hebrew", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const site = "https://elad-consulting.com";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale: Locale = isLocale(params.locale) ? params.locale : "he";
  const { meta } = getDict(locale);

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    authors: [{ name: "Elad Zoarets", url: site }],
    metadataBase: new URL(site),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        he: "/he",
        en: "/en",
        "x-default": "/he",
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: "website",
      locale: meta.ogLocale,
      alternateLocale: [meta.ogAlternate],
      siteName: "Elad Zoarets",
      url: `${site}/${locale}`,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: meta.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: ["/og-image.png"],
    },
  };
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const dir = locale === "he" ? "rtl" : "ltr";
  const skip = getDict(locale).a11y.skip;

  return (
    <html lang={locale} dir={dir} className="dark" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="dark light" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme') || 'dark';
                  var dark = theme !== 'light';
                  document.documentElement.classList.toggle('dark', dark);
                  document.documentElement.classList.toggle('light', !dark);
                } catch (e) {
                  document.documentElement.classList.add('dark');
                }
                document.addEventListener('DOMContentLoaded', function () {
                  var path = location.pathname.replace(/^\\/(he|en)/, '');
                  var hash = location.hash || '';
                  document.querySelectorAll('[data-locale-switch]').forEach(function (anchor) {
                    var code = anchor.getAttribute('data-locale-switch');
                    if (!code) return;
                    anchor.setAttribute('href', '/' + code + path + hash);
                  });
                  var here = location.pathname;
                  document.querySelectorAll('[data-nav]').forEach(function (anchor) {
                    if (anchor.pathname === here) {
                      anchor.setAttribute('aria-current', 'page');
                      anchor.classList.remove('text-muted');
                      anchor.classList.add('text-fg');
                    }
                  });
                });
              })();
            `,
          }}
        />
      </head>
      <body className={`${display.variable} ${sans.variable} ${mono.variable} bg-bg font-sans text-fg antialiased`}>
        <a className="skip-link" href="#content">
          {skip}
        </a>
        <Navbar locale={locale} />
        {children}
        <Footer locale={locale} />
      </body>
    </html>
  );
}
