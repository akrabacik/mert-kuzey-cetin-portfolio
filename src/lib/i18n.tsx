"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { L, Lang } from "./types";

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (s: L) => string };

const LangContext = createContext<Ctx>({ lang: "en", setLang: () => {}, t: (s) => s.en });

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = localStorage.getItem("lang") as Lang | null;
    if (saved === "en" || saved === "tr") setLangState(saved);
    else if (navigator.language?.toLowerCase().startsWith("tr")) setLangState("tr");
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    localStorage.setItem("lang", l);
  }, []);

  const t = useCallback((s: L) => s[lang], [lang]);

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
