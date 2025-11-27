import React, { useState, useRef, useEffect } from 'react';
import { Globe, Check } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';

export default function LanguageSwitcher() {
  const { language, changeLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  const languages = [
    { code: 'en', label: 'English', short: 'EN' },
    { code: 'bm', label: 'Bahasa Malaysia', short: 'BM' },
    { code: 'cn', label: '中文 (Chinese)', short: '中文' }
  ];

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="fixed bottom-6 left-6 z-[100]" ref={containerRef}>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="absolute bottom-full mb-3 left-0 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden min-w-[180px]"
          >
            <div className="py-1">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    changeLanguage(lang.code);
                    setIsOpen(false);
                  }}
                  className={`w-full px-4 py-2.5 text-left text-sm flex items-center justify-between hover:bg-slate-50 transition-colors ${
                    language === lang.code ? 'font-semibold text-[#0D3B3B] bg-slate-50' : 'text-slate-600'
                  }`}
                >
                  <span>{lang.label}</span>
                  {language === lang.code && <Check className="w-4 h-4" />}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="rounded-full h-12 pl-4 pr-5 bg-white/90 backdrop-blur-md hover:bg-white text-[#0D3B3B] border border-slate-200 shadow-lg hover:shadow-xl transition-all flex items-center gap-2.5"
      >
        <Globe className="w-5 h-5" />
        <span className="text-sm font-semibold">
          {languages.find(l => l.code === language)?.short || 'EN'}
        </span>
      </Button>
    </div>
  );
}