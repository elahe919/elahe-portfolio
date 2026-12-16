import Link from "next/link";
import { notFound } from "next/navigation";
import { dictionaries, hasLocale } from "../dictionaries";
import LanguageSwitcher from "../components/LanguageSwitcher";

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const t = dictionaries[lang];

  return (
    <main className="min-h-screen bg-[#F7F9F6] text-[#26352B]">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-7">
        <Link href={`/${lang}`} className="text-xl font-semibold tracking-tight">
          {t.name}
          <span className="text-[#829B83]">.</span>
        </Link>

        <div className="hidden items-center gap-8 text-sm md:flex">
          <a href="#about" className="hover:text-[#829B83]">
            {t.nav.about}
          </a>
          <a href="#projects" className="hover:text-[#829B83]">
            {t.nav.projects}
          </a>
          <a href="#contact" className="hover:text-[#829B83]">
            {t.nav.contact}
          </a>
        </div>

        <div className="flex items-center gap-5">
          <LanguageSwitcher lang={lang} label={t.nav.switchTo} />
          <a
            href="#contact"
            className="rounded-full border border-[#829B83] px-5 py-2 text-sm transition hover:bg-[#829B83] hover:text-white"
          >
            {t.nav.cta}
          </a>
        </div>
      </nav>

      <section className="mx-auto flex min-h-[75vh] max-w-6xl flex-col justify-center px-6 py-20">
        {/* tracking (letter-spacing) breaks Persian letter joins, so it is off in RTL */}
        <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-[#829B83] rtl:normal-case rtl:tracking-normal">
          {t.hero.eyebrow}
        </p>

        <h1 className="max-w-4xl text-5xl font-semibold leading-tight tracking-tight md:text-7xl rtl:leading-snug rtl:tracking-normal">
          {t.hero.titleStart}
          <span className="block text-[#829B83]">{t.hero.titleAccent}</span>
          {t.hero.titleEnd}
        </h1>

        <p className="mt-8 max-w-xl text-lg leading-8 text-[#758078]">
          {t.hero.description}
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-full bg-[#526B56] px-7 py-3 text-sm text-white transition hover:bg-[#3F5844]"
          >
            {t.hero.primaryCta}
          </a>

          <a
            href="https://www.linkedin.com/in/elahe-beigi919"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[#D5DDD4] px-7 py-3 text-sm transition hover:border-[#829B83]"
          >
            {t.hero.linkedin} ↗
          </a>
        </div>
      </section>

      {/* <footer className="border-t border-[#E5EAE4] px-6 py-7 text-center text-sm text-[#758078]">
        © {new Date().getFullYear()} {t.name}. {t.footer.rights}
      </footer> */}
    </main>
  );
}