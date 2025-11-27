
import React from 'react';
import { LanguageProvider } from '@/components/LanguageContext';
import { PricingProvider } from '@/components/PricingContext';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';

// Wrapper to handle page view tracking on route change if needed at layout level
function LayoutContent({ children }) {
  const location = useLocation();
  
  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // Google Tag Manager & CSP
  useEffect(() => {
    // Content Security Policy
    const existingMeta = document.querySelector('meta[http-equiv="Content-Security-Policy"]');
    if (!existingMeta) {
      const meta = document.createElement('meta');
      meta.httpEquiv = 'Content-Security-Policy';
      meta.content = "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://tagmanager.google.com https://www.google-analytics.com https://*.googletagmanager.com https://www.google.com https://www.googleadservices.com https://googleads.g.doubleclick.net; script-src-elem 'self' 'unsafe-inline' https://www.googletagmanager.com https://tagmanager.google.com https://www.google-analytics.com https://*.googletagmanager.com https://www.google.com https://www.googleadservices.com https://googleads.g.doubleclick.net; connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://www.googletagmanager.com https://www.google.com https://ipapi.co https://pagead2.googlesyndication.com https://www.googleadservices.com https://googleads.g.doubleclick.net; img-src 'self' data: https://www.googletagmanager.com https://*.googletagmanager.com https://*.google-analytics.com https://ssl.gstatic.com https://www.gstatic.com https://qtrypzzcjebvfcihiynt.supabase.co https://images.unsplash.com https://res.cloudinary.com https://www.transparenttextures.com https://www.google.com https://googleads.g.doubleclick.net https://pagead2.googlesyndication.com https://www.googleadservices.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://googletagmanager.com https://tagmanager.google.com; font-src 'self' https://fonts.gstatic.com data:; frame-src https://www.googletagmanager.com;";
      document.head.appendChild(meta);
    }

    // Initialize GTM
    (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
    new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
    'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
    })(window,document,'script','dataLayer','GTM-MKH5F9VB');
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative">
      <noscript>
        <iframe 
          src="https://www.googletagmanager.com/ns.html?id=GTM-MKH5F9VB" 
          height="0" 
          width="0" 
          style={{ display: 'none', visibility: 'hidden' }}
          title="gtm"
        />
      </noscript>
      <div className="flex-grow">
        {children}
      </div>
      <LanguageSwitcher />
    </div>
  );
}

export default function Layout({ children }) {
  return (
    <PricingProvider>
      <LanguageProvider>
        <LayoutContent>{children}</LayoutContent>
      </LanguageProvider>
    </PricingProvider>
  );
}
