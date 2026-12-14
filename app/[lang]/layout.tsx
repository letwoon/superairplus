import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "@fontsource/inter/400.css";
import "@fontsource/inter/600.css";
import "@fontsource/montserrat/700.css";
import "@fontsource/montserrat/800.css";
import "../globals.css";
import { MotionProvider } from "../motion";
import { dictionaries, hasLocale, localeInfo, locales } from "@/lib/i18n";

// Only /en (served at "/" by proxy.ts) and /zh exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return {
    title: dictionaries[lang].meta.title,
    description: dictionaries[lang].meta.description,
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <html lang={localeInfo[lang].htmlLang}>
      <body className="bg-white font-sans text-ink antialiased">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
