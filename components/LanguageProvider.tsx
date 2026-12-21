"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { DICT, type Lang } from "@/lib/i18n";

interface LanguageContextValue {
  lang: Lang;
  setLang: (next: Lang) => void;
  t: (typeof DICT)[Lang];
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "vi",
  setLang: () => {},
  t: DICT.vi,
});

function applyLangDom(lang: Lang) {
  document.documentElement.lang = lang;
  document.documentElement.setAttribute("data-lang", lang);
  document.body.setAttribute("data-lang", lang);
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("vi");

  useEffect(() => {
    const saved = window.localStorage.getItem("limfphoto-lang");
    const initial: Lang = saved === "en" ? "en" : "vi";
    queueMicrotask(() => setLangState(initial));
    applyLangDom(initial);
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    window.localStorage.setItem("limfphoto-lang", next);
    applyLangDom(next);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: DICT[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}