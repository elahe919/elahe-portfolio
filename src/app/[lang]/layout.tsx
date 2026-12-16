import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Geist, Vazirmatn } from "next/font/google";
import "../globals.css";
import { dictionaries, directions, hasLocale, locales } from "../dictionaries";

const geist = Geist({ subsets: ["latin"] });
const vazir = Vazirmatn({ subsets: ["arabic", "latin"] });

type Params = Promise<{ lang: string }>;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return {
    title: dictionaries[lang].meta.title,
    description: dictionaries[lang].meta.description,
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Params;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html lang={lang} dir={directions[lang]} className="h-full antialiased">
      <body
        className={`${
          lang === "fa" ? vazir.className : geist.className
        } min-h-full flex flex-col`}
      >
        {children}
      </body>
    </html>
  );
}