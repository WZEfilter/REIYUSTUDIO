import { useEffect } from 'react';
import { useLanguage } from './LanguageContext';
import { usePricing } from './PricingContext';

export default function PageSEO({ activeSection }) {
  const { t } = useLanguage();
  const { monthly, oneTime, formatPrice, loading } = usePricing();

  const pricingParams = {
    monthlyPrice: formatPrice(monthly),
    oneTimePrice: formatPrice(oneTime)
  };

  useEffect(() => {
    if (loading) return;

    // Determine the key for translations based on active section
    // Fallback to 'hero' (home) if activeSection isn't defined in seo
    // Or 'default' if all else fails
    const sectionKey = activeSection || 'hero';
    
    // Helper to check if a translation key exists
    // Note: t() function usually returns the key if not found, or falls back to en.
    // But our t() implementation handles placeholders. 
    // We'll try to get the specific section title, fallback to default.
    
    let title = t(`seo.${sectionKey}.title`, pricingParams);
    let description = t(`seo.${sectionKey}.description`, pricingParams);
    
    // If the translation returned the key itself (meaning missing), fallback to default
    if (title.startsWith('seo.') || !title) {
      title = t('seo.default.title', pricingParams);
    }
    if (description.startsWith('seo.') || !description) {
      description = t('seo.default.description', pricingParams);
    }
    
    const keywords = t('seo.default.keywords', pricingParams);

    // Update Document Title
    document.title = title;

    // Update Meta Description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = description;
      document.head.appendChild(meta);
    }

    // Update Keywords
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', keywords);
    } else {
      const meta = document.createElement('meta');
      meta.name = 'keywords';
      meta.content = keywords;
      document.head.appendChild(meta);
    }

    // Update OG Title
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', title);
    } else {
      const meta = document.createElement('meta');
      meta.setAttribute('property', 'og:title');
      meta.content = title;
      document.head.appendChild(meta);
    }

    // Update OG Description
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute('content', description);
    } else {
      const meta = document.createElement('meta');
      meta.setAttribute('property', 'og:description');
      meta.content = description;
      document.head.appendChild(meta);
    }

    // Theme Color (Static for now, but good to keep ensured)
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (!themeColor) {
      const meta = document.createElement('meta');
      meta.name = 'theme-color';
      meta.content = '#0D3B3B';
      document.head.appendChild(meta);
    }

  }, [activeSection, loading, monthly, oneTime, formatPrice, t]);

  return null; // This component does not render anything visible
}