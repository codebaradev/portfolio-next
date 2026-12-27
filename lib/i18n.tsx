"use client";

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { en, type SiteContent } from "./locales/en";
import { id } from "./locales/id";

export type Lang = "id" | "en";

const dicts: Record<Lang, SiteContent> = { id, en };

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: SiteContent;
}

const Ctx = createContext<LangCtx>({ lang: "id", setLang: () => {}, t: id });

// ponytail: no i18n dep, one context covers two languages
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("id");
  useEffect(() => {
    try {
      if (localStorage.getItem("lang") === "en") setLangState("en");
    } catch {}
  }, []);
  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
  }, []);
  return <Ctx.Provider value={{ lang, setLang, t: dicts[lang] }}>{children}</Ctx.Provider>;
}

export function useContent() {
  return useContext(Ctx);
}

// ponytail: static EN import for server metadata, no hook needed there
export { en };
