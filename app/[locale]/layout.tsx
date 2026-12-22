import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "@fontsource-variable/heebo/wght.css";
import "@fontsource-variable/jetbrains-mono/wght.css";
import "../globals.css";
import { Analytics } from "@vercel/analytics/next";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { JsonLd } from "@/components/site/JsonLd";
import { TrafficCapture } from "@/components/site/TrafficCapture";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { graph, personNode, websiteNode } from "@/lib/schema";
import { verificationMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { getSite } from "@/lib/site-copy";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { locale: string } }): Metadata {
  const locale: Locale = isLocale(params.locale) ? params.locale : "he";
  const meta = getSite(locale).meta;

  return {
    title: meta.title,
    description: meta.description,
    authors: [{ name: "Elad Zoarets", url: SITE_URL }],
    metadataBase: new URL(SITE_URL),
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
      locale: locale === "he" ? "he_IL" : "en_US",
      alternateLocale: [locale === "he" ? "en_US" : "he_IL"],
      siteName: "Elad Zoarets",
      url: `${SITE_URL}/${locale}`,
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: meta.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: ["/og-image.png"],
    },
    ...verificationMetadata(),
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
  const skip = locale === "he" ? "דלג לתוכן" : "Skip to content";

  return (
    <html lang={locale} dir={dir} className="dark" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="dark light" />
        <JsonLd data={graph([personNode(locale), websiteNode()])} />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                document.documentElement.classList.add('dark');
                document.documentElement.classList.remove('light');
                document.addEventListener('DOMContentLoaded', function () {
                  var path = location.pathname.replace(/^\\/(he|en)/, '');
                  var hash = location.hash || '';
                  var search = location.search || '';
                  document.querySelectorAll('[data-locale-switch]').forEach(function (anchor) {
                    var code = anchor.getAttribute('data-locale-switch');
                    if (!code) return;
                    anchor.setAttribute('href', '/' + code + path + search + hash);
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
      <body className="bg-bg font-sans text-fg antialiased">
        <a className="skip-link" href="#content">
          {skip}
        </a>
        <TrafficCapture />
        <Navbar locale={locale} />
        {children}
        <Footer locale={locale} />
        <Analytics />
      </body>
    </html>
  );
}
