import React, { createContext, useState, useContext, useEffect } from 'react';
import { translations } from './translations';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('site_language');
    if (savedLanguage && ['en', 'bm', 'cn'].includes(savedLanguage)) {
      setLanguage(savedLanguage);
    }
  }, []);

  const changeLanguage = (lang) => {
    setLanguage(lang);
    localStorage.setItem('site_language', lang);
  };

  const t = (key, params = {}) => {
    const keys = key.split('.');
    let value = translations[language];
    let result = key;
    
    // Helper to find value
    const findValue = (obj, path) => {
      let current = obj;
      for (const k of path) {
        if (current && current[k]) {
          current = current[k];
        } else {
          return null;
        }
      }
      return current;
    };

    const langValue = findValue(translations[language], keys);
    if (langValue) {
      result = langValue;
    } else {
      const enValue = findValue(translations['en'], keys);
      if (enValue) {
        result = enValue;
      }
    }

    // Replace placeholders if result is string
    if (typeof result === 'string') {
      Object.keys(params).forEach(param => {
        result = result.replace(new RegExp(`{{${param}}}`, 'g'), params[param]);
      });
    }

    return result;
  };

  // Helper to get localized content like arrays (faqs, projects)
  const getContent = (key, params = {}) => {
    const keys = key.split('.');
    
    // Helper to traverse
    const traverse = (obj, path) => {
      let current = obj;
      for (const k of path) {
        if (current && current[k]) {
          current = current[k];
        } else {
          return undefined;
        }
      }
      return current;
    };

    // Try current language
    let result = traverse(translations[language], keys);
    if (result === undefined) {
      // Fallback to English
      result = traverse(translations['en'], keys);
    }

    if (result === undefined) return undefined;

    // Recursive replacement helper
    const replaceInStructure = (item) => {
      if (typeof item === 'string') {
        let str = item;
        Object.keys(params).forEach(param => {
          str = str.replace(new RegExp(`{{${param}}}`, 'g'), params[param]);
        });
        return str;
      } else if (Array.isArray(item)) {
        return item.map(replaceInStructure);
      } else if (typeof item === 'object' && item !== null) {
        const newObj = {};
        Object.keys(item).forEach(k => {
          newObj[k] = replaceInStructure(item[k]);
        });
        return newObj;
      }
      return item;
    };

    return replaceInStructure(result);
  }

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t, getContent }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);