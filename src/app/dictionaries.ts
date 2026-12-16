export const locales = ["en", "fa"] as const;
export type Locale = (typeof locales)[number]; // "en" | "fa"
export const defaultLocale: Locale = "fa";

export const directions: Record<Locale, "ltr" | "rtl"> = {
  en: "ltr",
  fa: "rtl",
};

// Type guard: after this check, TypeScript knows value is "en" | "fa"
export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

const en = {
  meta: {
    title: "Elahe Beigi | Front-end Developer",
    description:
      "Portfolio of Elahe Beigi, a Front-end Developer with 3 years of experience.",
  },
  name: "Elahe Beigi",
  nav: {
    about: "About",
    projects: "Projects",
    contact: "Contact",
    cta: "Let's talk",
    switchTo: "فارسی",
  },
  hero: {
    eyebrow: "Hello, I'm Elahe",
    titleStart: "Building digital",
    titleAccent: "experiences",
    titleEnd: "with creativity & code.",
    description:
      "I'm a Front-end Developer with 3 years of experience, passionate about building modern and user-friendly web applications.",
    primaryCta: "Explore my work",
    linkedin: "LinkedIn",
  },
  footer: { rights: "All rights reserved." },
};

// The type comes from `en`, so `fa` must have exactly the same keys.
// If you forget a key, TypeScript shows an error.
export type Dictionary = typeof en;

const fa: Dictionary = {
  meta: {
    title: "الهه بیگی | توسعه‌دهنده فرانت‌اند",
    description:
      "نمونه‌کارهای الهه بیگی، توسعه‌دهنده فرانت‌اند با ۳ سال سابقه.",
  },
  name: "الهه بیگی",
  nav: {
    about: "درباره من",
    projects: "پروژه‌ها",
    contact: "تماس",
    cta: "در تماس باشیم",
    switchTo: "English",
  },
  hero: {
    eyebrow: "سلام، من الهه‌ام",
    titleStart: "ساختن",
    titleAccent: "تجربه‌های دیجیتال",
    titleEnd: "با خلاقیت و کد.",
    description:
      "من توسعه‌دهنده فرانت‌اند با ۳ سال سابقه‌ام و عاشق ساخت اپلیکیشن‌های وب مدرن و کاربرپسندم.",
    primaryCta: "نمونه‌کارهایم را ببینید",
    linkedin: "لینکدین",
  },
  footer: { rights: "تمام حقوق محفوظ است." },
};

export const dictionaries: Record<Locale, Dictionary> = { en, fa };