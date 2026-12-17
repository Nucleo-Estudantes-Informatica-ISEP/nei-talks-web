import en from "./en.json";
import pt from "./pt.json";

export const languages = ["pt", "en"] as const;
export type Lang = (typeof languages)[number];
export type TranslationKey = keyof typeof pt;

export const defaultLang: Lang = "pt";

// Language endonyms: always shown in their own language, never translated
// per the current page's locale.
export const langLabels: Record<Lang, string> = {
  pt: "Português",
  en: "English",
};

export const dictionaries: Record<Lang, Record<TranslationKey, string>> = {
  pt,
  en,
};

function isLang(value: string | undefined): value is Lang {
  return languages.includes(value as Lang);
}

/** PT lives at the root and EN under `/en/`. */
export function getLangFromPath(pathname: string): Lang {
  const [, segment] = pathname.split("/");
  return isLang(segment) && segment !== defaultLang ? segment : defaultLang;
}

export function getLangFromUrl(url: URL): Lang {
  return getLangFromPath(url.pathname);
}

/** Path of a page in a language. `path` starts with `/`. */
export function localizedPath(path: string, lang: Lang): string {
  return lang === defaultLang ? path : `/${lang}${path === "/" ? "/" : path}`;
}

export function useTranslations(lang: Lang) {
  return function t(key: TranslationKey): string {
    return dictionaries[lang][key];
  };
}
