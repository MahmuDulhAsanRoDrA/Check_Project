import React, { createContext, useContext, useEffect, useState } from "react";
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { storage } from '../lib/storage';

import en from "./locales/en.json";
import es from "./locales/es.json";
import bn from "./locales/bn.json";

type Locales = "en" | "es" | "bn";

const LOCALES: Record<Locales, any> = { en, es, bn };

type I18nContextType = {
  locale: Locales;
  t: (path: string) => any;
  setLocale: (l: Locales) => void;
};

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocaleState] = useState<Locales>("en");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    
    // Load locale from storage on mount with timeout
    const loadLocale = async () => {
      try {
        // Set timeout to prevent hanging
        timeoutId = setTimeout(() => {
          console.warn('⚠️ i18n: Locale load timeout - using default');
          setIsLoading(false);
        }, 2000); // 2 second timeout

        const savedLocale = await storage.getItem("locale");
        clearTimeout(timeoutId);
        
        if (savedLocale && (savedLocale === "en" || savedLocale === "es" || savedLocale === "bn")) {
          setLocaleState(savedLocale as Locales);
        }
      } catch (error) {
        console.error("Error loading locale:", error);
        clearTimeout(timeoutId);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadLocale();
    
    return () => clearTimeout(timeoutId);
  }, []);

  const setLocale = async (l: Locales) => {
    try {
      await storage.setItem("locale", l);
      setLocaleState(l);
    } catch (error) {
      console.error("Error saving locale:", error);
    }
  };

  const t = (path: string) => {
    const parts = path.split(".");
    let cur: any = LOCALES[locale];
    for (const p of parts) {
      if (!cur) return path;
      cur = cur[p];
    }
    return cur;
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0EA5E9" />
      </View>
    );
  }

  return <I18nContext.Provider value={{ locale, t, setLocale }}>{children}</I18nContext.Provider>;
};

export const useI18n = () => {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
};

export const availableLocales: { code: Locales; label: string }[] = [
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
  { code: "bn", label: "বাংলা" },
];

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
});
