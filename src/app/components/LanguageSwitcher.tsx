import Link from "next/link";
import type { Locale } from "../dictionaries";

type Props = {
  lang: Locale;
  label: string;
};

export default function LanguageSwitcher({ lang, label }: Props) {
  const other: Locale = lang === "en" ? "fa" : "en";

  return (
    <Link
      href={`/${other}`}
      hrefLang={other}
      className="text-sm text-[#758078] transition hover:text-[#829B83]"
    >
      {label}
    </Link>
  );
}