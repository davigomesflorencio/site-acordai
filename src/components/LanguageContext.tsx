import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { contentByLang, type Language } from "../data/content";

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  content: (typeof contentByLang)[Language];
}

const STORAGE_KEY = "acordai-lang";

function getInitialLanguage(): Language {
  if (typeof window === "undefined") return "pt";
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === "pt" || saved === "en") return saved;
  return navigator.language.toLowerCase().startsWith("en") ? "en" : "pt";
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: Readonly<{ children: ReactNode }>) {
  const [lang, setLang] = useState<Language>(getInitialLanguage);

  const updateLang = useCallback((next: Language) => {
    setLang(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
  }, [lang]);

  const value = useMemo(
    () => ({ lang, setLang: updateLang, content: contentByLang[lang] }),
    [lang, updateLang]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
