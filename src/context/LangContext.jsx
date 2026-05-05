import React, { createContext, useContext, useState } from "react";
import { translations } from "../i18n/translations";

const LangContext = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState(localStorage.getItem("medbook_lang") || "uz");
  const t = translations[lang];
  const switchLang = (l) => { setLang(l); localStorage.setItem("medbook_lang", l); };
  return <LangContext.Provider value={{ lang, t, switchLang }}>{children}</LangContext.Provider>;
}

export function useLang() { return useContext(LangContext); }
